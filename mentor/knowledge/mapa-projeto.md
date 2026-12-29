# Mapa do projeto (retrato cfc618c)

Loja única. Front React 19 + Vite + TS + Tailwind 4; back Express 5 + Prisma 7 + PostgreSQL.
Gerenciador: Bun. Identidade Google via Firebase, imagens no Cloudinary, e-mails via Resend.

Caminho de uma requisição: `routes` → middlewares → `controllers` → `services` → `repositories` → banco.

| Domínio | Prefixo HTTP | Onde começar (em `back-end/src`) |
|---|---|---|
| Login, cadastro, sessão, reset | `/auth` | `routes/auth.routes.ts`, `services/auth.service.ts`, `services/passwordReset.service.ts` |
| Login Google | `/auth/google` | `services/google/`, `repositories/googleIdentity.repository.ts` |
| Avatar | `/auth/avatar` | `services/avatar.service.ts` |
| Produtos | `/auth/products` | `routes/products.routes.ts`, `services/uploads/` |
| Carrinho | `/auth/...cart...` | `routes/cart.routes.ts`, `repositories/cart.repository.ts`, `repositories/userLock.ts` |
| Pedidos | `/orders` | `services/orderServices/`, `repositories/order.respository.ts` (o nome tem esse typo) |
| Métricas (admin) | `/admin/analytics` | `services/analytics/` |
| Auditoria (admin) | `/admin/audit-logs` | `services/audit.service.ts` |

Front (`front-end/src`): `shared/routes/AppRoutes.tsx` (páginas), `shared/services/api/` (HTTP),
`constant/queryKeys.ts` (cache), `shared/services/session.ts` (sessão), `shared/stores/` (só UI).

Montagem global em `back-end/src/app.ts`: trust proxy → helmet → requestContext → mutationOrigin →
CORS → JSON → cookies → rotas → errorHandler.
