import type { Prisma } from '../../generated/prisma/index.js';
import { prisma } from '../db.js';
import { AppError } from '../errors/AppError.js';

/**
 * @description Garante a execução sequencial (serializada) de operações críticas de um mesmo usuário utilizando bloqueio pessimista a nível de linha (Row-Level Lock) no banco de dados.
 *
 * A trava (`FOR UPDATE`) é aplicada diretamente no registro da tabela `User` em vez de tabelas
 * filhas (como `Cart` ou `CartItem`), garantindo proteção contra condições de corrida (race conditions) mesmo quando o carrinho está vazio ou ainda não possui registros vinculados.
 *
 * @template T Tipo de retorno esperado da operação transacional.
 * @param userId - ID do usuário cuja linha será bloqueada durante a transação.
 * @param operation - Callback contendo as queries que devem rodar de forma isolada sob a transação (`tx`).
 * @throws {AppError} Lança erro 401 caso o usuário não exista ou tenha sido inativado (soft delete).
 * @returns O resultado resolvido da função `operation`.
 */
export function withUserLock<T>(
  userId: string,
  operation: (tx: Prisma.TransactionClient) => Promise<T>,
): Promise<T> {
  return prisma.$transaction(
    async (tx) => {
      // Aplica um lock exclusivo na linha do usuário; requisições simultâneas aguardarão o fim desta transação
      const users = await tx.$queryRaw<{ id: string }[]>`
      SELECT "id" FROM "User" WHERE "id" = ${userId} AND "deletedAt" IS NULL FOR UPDATE
    `;
      if (users.length !== 1) throw new AppError(401, 'Usuário não autenticado');
      return operation(tx);
    },
    { isolationLevel: 'ReadCommitted' },
  );
}
