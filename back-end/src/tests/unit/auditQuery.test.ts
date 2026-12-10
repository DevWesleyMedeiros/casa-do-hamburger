import { randomUUID } from 'node:crypto';
import { beforeEach, expect, it, vi } from 'vitest';
import { auditRepository } from '../../repositories/audit.repository.js';
import { auditQuerySchema, encodeAuditCursor } from '../../schemas/audit.schema.js';
const { findMany } = vi.hoisted(() => ({ findMany: vi.fn() }));
vi.mock('../../db.js', () => ({ prisma: { auditLog: { findMany } } }));
beforeEach(() => vi.resetAllMocks());

it('consulta persistência com filtros, intervalo e cursor composto combinados sem perder os limites', async () => {
  const cursor = { createdAt: '2026-10-29T12:00:00.000Z', id: randomUUID() };
  const actorId = randomUUID();
  findMany.mockResolvedValue([]);
  await auditRepository.list(
    auditQuerySchema.parse({
      from: '2026-10-01T00:00:00Z',
      to: '2026-11-01T00:00:00Z',
      action: 'ORDER_CANCELLED',
      entityType: 'ORDER',
      entityId: 'test-order',
      actorId,
      limit: '20',
      cursor: encodeAuditCursor(cursor),
    }),
  );
  expect(findMany).toHaveBeenCalledWith({
    where: {
      action: 'ORDER_CANCELLED',
      entityType: 'ORDER',
      entityId: 'test-order',
      actorId,
      createdAt: { gte: new Date('2026-10-01T00:00:00Z'), lt: new Date('2026-11-01T00:00:00Z') },
      OR: [
        { createdAt: { lt: new Date(cursor.createdAt) } },
        { createdAt: new Date(cursor.createdAt), id: { lt: cursor.id } },
      ],
    },
    take: 21,
    orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
  });
});
