import { randomUUID } from 'node:crypto';
import type { Prisma } from '../../../generated/prisma/index.js';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { AppError } from '../../errors/AppError.js';
import { OrderRepository } from '../../repositories/order.respository.js';
import { auditRepository } from '../../repositories/audit.repository.js';
import { resendEmailService } from '../../services/email/resendEmail.service.js';
import { OrderServiceItems } from '../../services/orderServices/order.service.js';
import { notifyOrderStatusChanged } from '../../services/orderServices/orderNotification.service.js';

vi.mock('../../repositories/order.respository.js', () => ({
  OrderRepository: { findOrderById: vi.fn(), updateOrderStatus: vi.fn() },
}));
vi.mock('../../repositories/audit.repository.js', () => ({ auditRepository: { append: vi.fn() } }));
vi.mock('../../services/email/resendEmail.service.js', () => ({
  resendEmailService: { sendGenericEmail: vi.fn(), sendPasswordResetEmail: vi.fn() },
}));
const actor = {
  id: randomUUID(),
  admin: true,
  requestId: randomUUID(),
  actorName: 'Admin auditado',
};
const order: NonNullable<Awaited<ReturnType<typeof OrderRepository.findOrderById>>> = {
  id: randomUUID(),
  userId: randomUUID(),
  customerName: 'Cliente',
  status: 'PENDING',
  total: 2990,
  deletedAt: null,
  createdAt: new Date(),
  updatedAt: new Date(),
  items: [],
  payment: [],
  user: { email: 'owner@example.invalid' },
};
beforeEach(() => {
  vi.resetAllMocks();
  vi.mocked(OrderRepository.findOrderById).mockResolvedValue(order);
  vi.mocked(OrderRepository.updateOrderStatus).mockImplementation(
    async (_id, _expected, status, audit) => {
      // O nome do ator é resolvido no banco dentro da transação; o stub simula
      // tx.user.findUniqueOrThrow usado pelo auditService.record.
      await audit?.({
        user: { findUniqueOrThrow: vi.fn().mockResolvedValue({ name: actor.actorName }) },
      } as unknown as Prisma.TransactionClient);
      return { ...order, status };
    },
  );
});
afterEach(() => vi.restoreAllMocks());

it('confirma PENDING → PREPARING, registra auditoria e retorna o status atualizado', async () => {
  const result = await OrderServiceItems.updateStatus(order.id, 'PREPARING', actor);

  expect(result.status).toBe('PREPARING');
  expect(OrderRepository.updateOrderStatus).toHaveBeenCalledWith(
    order.id,
    'PENDING',
    'PREPARING',
    expect.any(Function),
  );
  expect(auditRepository.append).toHaveBeenCalledWith(
    expect.anything(),
    expect.objectContaining({
      action: 'ORDER_STATUS_CHANGED',
      entityId: order.id,
      before: { status: 'PENDING' },
      after: { status: 'PREPARING' },
    }),
  );
  expect(resendEmailService.sendGenericEmail).toHaveBeenCalledTimes(1);
});

it.each(['cancel', 'status'] as const)(
  'cancelamento via %s audita antes de notificar o proprietário com identificador completo',
  async (route) => {
    let audited = false;
    vi.mocked(auditRepository.append).mockImplementation(async () => {
      audited = true;
      return {} as Awaited<ReturnType<typeof auditRepository.append>>;
    });
    vi.mocked(resendEmailService.sendGenericEmail).mockImplementation(async (email) => {
      expect(audited).toBe(true);
      expect(email.to).toBe(order.user.email);
      expect(email.html).toContain(order.id);
      expect(email.html).toContain('cancelado');
    });
    const result =
      route === 'cancel'
        ? await OrderServiceItems.cancelOrder(order.id, actor)
        : await OrderServiceItems.updateStatus(order.id, 'CANCELLED', actor);
    expect(result.status).toBe('CANCELLED');
    expect(auditRepository.append).toHaveBeenCalledWith(
      expect.anything(),
      expect.objectContaining({ action: 'ORDER_CANCELLED', entityId: order.id, actorId: actor.id }),
    );
    expect(resendEmailService.sendGenericEmail).toHaveBeenCalledTimes(1);
    expect(result).not.toHaveProperty('user');
  },
);
it('não envia enquanto o repository não confirmar a alteração', async () => {
  let confirm!: (value: typeof order) => void;
  vi.mocked(OrderRepository.updateOrderStatus).mockReturnValue(
    new Promise((resolve) => {
      confirm = resolve;
    }),
  );
  const pending = OrderServiceItems.cancelOrder(order.id, actor);
  await vi.waitFor(() => expect(confirm).toBeDefined());
  expect(resendEmailService.sendGenericEmail).not.toHaveBeenCalled();
  confirm({ ...order, status: 'CANCELLED' });
  await pending;
  expect(resendEmailService.sendGenericEmail).toHaveBeenCalledTimes(1);
});
it.each([409, 500])('não envia quando a escrita falha com %i', async (status) => {
  vi.mocked(OrderRepository.updateOrderStatus).mockRejectedValue(
    new AppError(status, 'Write failed'),
  );
  await expect(OrderServiceItems.cancelOrder(order.id, actor)).rejects.toMatchObject({ status });
  expect(resendEmailService.sendGenericEmail).not.toHaveBeenCalled();
});
it('não envia se a auditoria obrigatória rejeitar a operação', async () => {
  vi.spyOn(console, 'error').mockImplementation(() => {});
  vi.mocked(auditRepository.append).mockRejectedValue(new Error('AUDIT_FAILED'));
  await expect(OrderServiceItems.cancelOrder(order.id, actor)).rejects.toThrow('AUDIT_FAILED');
  expect(resendEmailService.sendGenericEmail).not.toHaveBeenCalled();
});
it.each(['READY', 'DELIVERED', 'CANCELLED'] as const)(
  'não notifica cancelamento inválido em %s',
  async (status) => {
    vi.mocked(OrderRepository.findOrderById).mockResolvedValue({ ...order, status });
    await expect(OrderServiceItems.cancelOrder(order.id, actor)).rejects.toMatchObject({
      status: 422,
    });
    expect(OrderRepository.updateOrderStatus).not.toHaveBeenCalled();
    expect(resendEmailService.sendGenericEmail).not.toHaveBeenCalled();
  },
);
it('não notifica acesso sem autorização ou pedido inexistente', async () => {
  await expect(
    OrderServiceItems.cancelOrder(order.id, { ...actor, admin: false }),
  ).rejects.toMatchObject({ status: 404 });
  await expect(
    OrderServiceItems.updateStatus(order.id, 'CANCELLED', { ...actor, admin: false }),
  ).rejects.toMatchObject({ status: 403 });
  vi.mocked(OrderRepository.findOrderById).mockResolvedValue(null);
  await expect(OrderServiceItems.cancelOrder(order.id, actor)).rejects.toMatchObject({
    status: 404,
  });
  expect(resendEmailService.sendGenericEmail).not.toHaveBeenCalled();
});
it('falha de envio mantém resposta confirmada e registra somente código e pedido', async () => {
  const log = vi.spyOn(console, 'error').mockImplementation(() => {});
  vi.mocked(resendEmailService.sendGenericEmail).mockRejectedValue(
    new Error('secret-token-and-private-email'),
  );
  expect((await OrderServiceItems.cancelOrder(order.id, actor)).status).toBe('CANCELLED');
  expect(log.mock.calls).toEqual([['[ORDER_STATUS_EMAIL_FAILED]', { orderId: order.id }]]);
});
it('escapa identificador no HTML de notificação', async () => {
  await notifyOrderStatusChanged(resendEmailService, {
    to: order.user.email,
    orderId: '<img src=x>',
    status: 'CANCELLED',
  });
  expect(vi.mocked(resendEmailService.sendGenericEmail).mock.calls[0]![0].html).toContain(
    '&lt;img src=x&gt;',
  );
});
