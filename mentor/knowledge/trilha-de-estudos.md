# Trilha de estudos

Regra: siga **uma ação do usuário de ponta a ponta** antes de estudar tudo de uma camada.

| Etapa | Estude | Onde | Você aprendeu se consegue... |
|---|---|---|---|
| 0 | Visão do produto | `README.md`, seção 1 das REGRAS | explicar o que o sistema faz |
| 1 | Entrada do front | `front-end/src/main.tsx`, `shared/routes/AppRoutes.tsx` | dizer qual URL abre qual tela |
| 2 | Catálogo (primeiro fluxo completo) | `shared/services/api/products/` até `back-end/src/routes/products.routes.ts` | desenhar da tela ao banco |
| 3 | Camadas e validação | `app.ts`, `schemas/`, `controllers/`, `services/` | dizer o papel de cada camada |
| 4 | Banco | `back-end/prisma/schema.prisma` | explicar relações e o snapshot |
| 5 | Sessão e segurança | `middlewares/authMiddlewares.ts`, `rateLimiter.ts`, `mutationOrigin.ts` | diferenciar 401, 403 e 429 |
| 6 | Cache e sessão no front | `shared/queryClient.ts`, `constant/queryKeys.ts`, `shared/services/session.ts` | explicar o que é limpo no logout |
| 7 | UI otimista | `hook/useCartItemMutation.ts` | narrar snapshot e rollback |
| 8 | Concorrência | `repositories/userLock.ts`, `order.respository.ts` | explicar o lock e o erro 409 |
| 9 | Testes | `back-end/src/tests/`, `front-end/e2e/` | ler um teste e dizer o que ele prova |
| 10 | CI | `.github/workflows/ci.yml`, `scripts/quality-gate.mjs` | dizer o que bloqueia um PR |

Caminhos sem prefixo nas etapas 1 a 2 e 6 a 7 são de `front-end/src`; nas etapas 3, 5 e 8, de `back-end/src`.
