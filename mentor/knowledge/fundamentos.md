# Fundamentos e onde vê-los

| Área | Conceitos | Exemplo no projeto (abra antes de citar) |
|---|---|---|
| JavaScript | closure, promises, async/await, AbortController | `front-end/src/shared/services/sessionRequests.ts` |
| TypeScript | união, `Record`, generics, narrowing | `orderStateMachine.service.ts`, `userLock.ts` |
| React | componente, estado, efeito, hook próprio, lazy/Suspense | `AppRoutes.tsx`, `hook/` |
| Estado | servidor x interface, cache, invalidação | `queryClient.ts`, `shared/stores/` |
| Formulários | validação com schema | `shared/schemas/` |
| HTTP | métodos, status, cookies, CORS | `back-end/src/app.ts` |
| Node/Express | middleware, ordem, erro assíncrono | `middlewares/`, `utils/asyncHandler.ts` |
| SQL/Postgres | chave, índice, JOIN, transação, isolamento, lock | `schema.prisma`, `userLock.ts` |
| Segurança | hash, JWT, IDOR, XSS, CSRF, rate limit | `auth.service.ts`, `order.service.ts` |
| Testes | unitário, integração, E2E, mock | `tests/`, `front-end/e2e/` |
| CSS | layout, responsividade, tema | `front-end/src/index.css` |
| Next.js (não usado aqui) | Server/Client Components, SSR, SSG, Route Handlers | comparar com Vite + Express |
