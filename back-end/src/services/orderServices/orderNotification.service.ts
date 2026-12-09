// service responsável pela notificação de status do pedido via e-mail, usando o EmailService (RF-39)
import type { OrderStatus } from '../../../generated/prisma/index.js';
import type { EmailService } from '../email/email.service.js';
import { escapeHtml } from '../../shared/utils/escapeHtml.js';

const STATUS_LABEL: Record<OrderStatus, string> = {
  PENDING: 'recebido',
  PREPARING: 'em preparo',
  READY: 'pronto para retirada/entrega',
  DELIVERED: 'entregue',
  CANCELLED: 'cancelado',
};

interface NotifyParams {
  to: string;
  orderId: string;
  status: OrderStatus;
}

/**
 * Envio "best-effort": uma falha no envio de e-mail NUNCA deve derrubar a
 * atualização de status do pedido (efeito colateral, não parte da transação).
 *
 * Recebe o EmailService por injeção (DIP) — o chamador passa a MESMA
 * instância já usada na RF-09, sem criar um novo client Resend aqui.
 */
export async function notifyOrderStatusChanged(
  emailService: EmailService,
  { to, orderId, status }: NotifyParams,
): Promise<void> {
  const label = STATUS_LABEL[status];
  const shortId = orderId.slice(0, 8); // id encurtado para exibição no e-mail (não é segredo, só pra ficar mais legível)

  try {
    await emailService.sendGenericEmail({
      to,
      subject: `Pedido #${shortId} atualizado: ${label}`,
      html: `<p>Olá! Seu pedido <strong>#${escapeHtml(orderId)}</strong> agora está: <strong>${escapeHtml(label)}</strong>.</p>
             <p>Agradecemos pela preferência!</p>`,
    });
  } catch {
    console.error('[ORDER_STATUS_EMAIL_FAILED]', { orderId });
  }
}
