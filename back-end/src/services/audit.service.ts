// Service responsável por registrar e listar logs de auditoria. Registra auditoria no banco de dados e para listar os registros de auditoria com paginação e filtragem. Também criar eventos de auditoria relacionados a mudanças de status de pedidos.

import type { OrderStatus, Prisma } from '../../generated/prisma/index.js';
import { toAuditDTO, type AuditPageDTO } from '../dtos/audit.dto.js';
import { AppError } from '../errors/AppError.js';
import { auditRepository } from '../repositories/audit.repository.js';
import {
  auditContextSchema,
  auditQuerySchema,
  encodeAuditCursor,
  sanitizeAuditEvent,
  type AuditEvent,
} from '../schemas/audit.schema.js';

export interface AuditActor {
  id: string;
  admin: boolean;
  requestId: string;
  actorName: string;
}
export const auditService = {
  async record(tx: Prisma.TransactionClient, actor: AuditActor, input: AuditEvent): Promise<void> {
    const user = await tx.user.findUniqueOrThrow({
      where: { id: actor.id },
      select: { name: true },
    });

    if (!actor.admin) throw new AppError(403, 'Acesso administrativo necessário');
    const context = auditContextSchema.parse({
      actorId: actor.id,
      requestId: actor.requestId,
      actorName: user.name,
    });
    const event = sanitizeAuditEvent(input);
    try {
      await auditRepository.append(tx, { ...event, ...context });
    } catch (error) {
      console.error('[AUDIT_WRITE_FAILED]', { requestId: context.requestId });
      throw error;
    }
  },

  async list(input: unknown): Promise<AuditPageDTO> {
    const query = auditQuerySchema.parse(input);
    const records = await auditRepository.list(query);
    const hasMore = records.length > query.limit;
    const items = records.slice(0, query.limit).map((record) => toAuditDTO(record));
    const last = items.at(-1);
    return {
      items,
      nextCursor:
        hasMore && last ? encodeAuditCursor({ id: last.id, createdAt: last.createdAt }) : null,
    };
  },
};

export function orderAuditEvent(
  entityId: string,
  before: OrderStatus,
  after: OrderStatus,
): AuditEvent {
  return sanitizeAuditEvent({
    action: after === 'CANCELLED' ? 'ORDER_CANCELLED' : 'ORDER_STATUS_CHANGED',
    entityType: 'ORDER',
    entityId,
    before: { status: before },
    after: { status: after },
  });
}
