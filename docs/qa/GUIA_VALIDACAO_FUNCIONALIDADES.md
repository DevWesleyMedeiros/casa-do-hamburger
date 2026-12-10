# Guia de Validação Técnica e Funcional

Data inicial: 30/10/2026. Branch: `feat/order-stability-customer-dashboard`.
Documento progressivo; nenhum checklist manual é presumido aprovado.

## A. Preparação do ambiente

Use Node 24 e Bun 1.4.2 (ambiente local observado), PostgreSQL compatível com as
migrations e os manifests/lockfiles de cada pacote. A CI usa PostgreSQL 18.
Na raiz e em cada pacote, `bun install --frozen-lockfile` instala as dependências.
Não execute instalação com atualização de versões como tentativa de corrigir testes.

Configure localmente as variáveis indicadas nos `.env.example`, sem versionar segredos:
`DATABASE_URL`, `JWT_SECRET`, `FRONTEND_URL`, `RESEND_API_KEY`, `RESEND_FROM_EMAIL`,
Cloudinary e, para login Google, Firebase Admin e configuração Firebase do frontend.
`VITE_API_URL` deve apontar à API local (porta padrão 3000); frontend: 5173.
Use o mesmo hostname nos dois serviços para validar cookies no navegador.
Confira `back-end/src/config/runtimeEnvironment.ts` e a política de origem antes de iniciar.

### Banco e migrations

Somente em uma base nova, descartável e explicitamente autorizada, confira o destino
efetivo antes de executar, em `back-end/`, `bun run prisma:generate` e
`bun run prisma:migrate`. O segundo comando usa `prisma migrate dev`; não o execute
contra banco compartilhado, existente ou de produção. Migrations versionadas podem
ser aplicadas pelo mantenedor com a CLI local Prisma (`migrate deploy`) após revisão.
Não use `db push` nem seed em produção. Nenhuma migration é aplicada por este guia.

Integração e E2E fazem limpezas amplas. É obrigatório comprovar o ciclo de vida
descartável, o destino efetivo e a guarda em
`back-end/src/shared/utils/testDatabaseSafety.ts`. A guarda exige `NODE_ENV=test`,
`TEST_DATABASE_URL` local com usuário/base `casa_security_20261028`, porta explícita
e autorização temporária `.test-database-authorization.json` vinculada ao SHA-256
da conexão. Nome de base e arquivo de autorização isoladamente não comprovam
isolamento. Não copie uma autorização vencida nem reutilize credenciais de produção.
`back-end/tests/authorize-ci.mjs` destina-se apenas ao serviço efêmero do CI;
não simule `GITHUB_ACTIONS` para executá-lo localmente.

**Impedimento confirmado pelo mantenedor em 30/10/2026:** não existe banco
descartável preparado para esta tarefa. Integração, E2E e validação de persistência
ficam bloqueados. Não acessar banco existente, criar infraestrutura ou remover guardas.

### Inicialização e serviços externos

Em dois terminais, `bun run dev` em `back-end/` e `front-end/`; acesse
`http://localhost:5173`. O backend carrega `.env` explicitamente no script dev.
O Resend exige remetente/domínio verificado e destinatário permitido pelo ambiente.
Não contorne restrições do provedor. Testes automatizados devem substituir o envio;
teste real somente com conta e destinatário autorizados pelo mantenedor.
Cloudinary/Firebase reais exigem configuração própria; não publique chaves, cookies
ou URLs com tokens em screenshots, traces ou relatórios.

## B. Testes automatizados

Comandos em `back-end/`:

```sh
bun --no-env-file run test -- src/tests/unit
bun run lint
bun run format:check
bun run build
```

O primeiro comando restringe Vitest às suítes unitárias; revise mocks/imports antes
de executar. `pretest` executa lint. Sem banco seguro, não executar `bun run test`
sem filtro nem `test:coverage`. Após comprovar isolamento, a seleção de integração
é `bun run test -- src/tests/integration`; confira a seleção efetiva do script
`test:integration` antes de usá-lo.

Em `front-end/`:

```sh
bun --no-env-file run test:run
bun run lint
bun run format:check
bun run build
bun run test:e2e:typecheck
```

Com banco autorizado, fixtures sintéticas e Chromium instalado, use `bun run test:e2e`.
Leia `playwright.config.ts`, `e2e/fixtures.ts`, teardown e `back-end/tests/e2e/`
antes: os servidores são locais e os testes usam banco real com limpeza.
Sem esse ambiente, o comando E2E não está liberado. Consulte `.github/workflows/ci.yml`.
Na raiz, `node scripts/quality-gate.mjs --scope all` confere lint/formatação e hook;
`bun run check:tooling` confere as dependências da CLI. Nenhum substitui testes/build.

| Correção            | Unitários/DOM                                                                                                    | Integração/E2E existentes                                                     | Resultado esperado                                         |
| ------------------- | ---------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- | ---------------------------------------------------------- |
| Pedidos             | `back-end/src/tests/unit/orderStateMachine.test.ts`, `front-end/src/components/cardPedidos/CardPedidos.test.tsx` | `order.test.ts`, `securityConcurrency.test.ts`, `front-end/e2e/audit.spec.ts` | Transições válidas, feedback, proteção de estado e cache   |
| Senhas              | `back-end/src/tests/unit/emailOutput.test.ts`                                                                    | `passwordReset.test.ts`, `securityConcurrency.test.ts`                        | Hash, expiração, consumo único e login com nova senha      |
| Auditoria           | `back-end/src/tests/unit/audit.test.ts`, `front-end/src/pages/admin/AuditLogs.test.tsx`                          | `audit.test.ts`, `front-end/e2e/audit.spec.ts`                                | DTO mínimo, filtros/cursor, RBAC e rollback                |
| Cancelamento/e-mail | `back-end/src/tests/unit/emailOutput.test.ts`                                                                    | `order.test.ts`, `audit.test.ts`, `front-end/e2e/audit.spec.ts`               | Só notificar após commit e não reverter por falha de envio |

Os nomes sem prefixo de integração acima são relativos a
`back-end/src/tests/integration/`. Os testes unitários não comprovam PostgreSQL,
entrega de e-mail ou comportamento real do navegador.

## C. Testes manuais no navegador

### TEST-ORDERS-001 — Status e cards

Pré-requisitos: ambiente isolado, API/frontend ativos, admin e cliente sintéticos,
pedido PENDING com itens conhecidos.

1. Como admin, abra `/pedidos`, filtre Pendentes e selecione Em preparo.
2. Durante a requisição, confirme que outra mudança não pode ser enviada pela tela.
3. Aguarde sucesso; o card deve sair de Pendentes e aparecer em Preparando.
4. Recarregue e confirme PREPARING; avance para READY e depois DELIVERED.
5. Confira que estados terminais não oferecem alterações e que PENDING não oferece READY.
6. Em outro pedido, cancele como admin em PENDING e PREPARING; confira filtros.
7. Pelo cliente HTTP autenticado, tente transição proibida (422), sem sessão (401),
   cliente comum (403) e ID inexistente (404). Em duas requisições concorrentes ao
   mesmo estado observado, confirme que só uma vence e o conflito retorna 409.
8. Simule falha de rede/API; confira mensagem e estado anterior, sem sucesso falso.

Aprovação: cards/filtros/indicadores refletem o estado confirmado; reconsulta após
conflito recupera o estado do servidor. Nenhum efeito de outra sessão é aplicado.

### TEST-AUTH-001 — Recuperação e redefinição

Pré-requisitos: conta LOCAL com senha conhecida, GOOGLE sem senha, caixa de teste
autorizada no Resend e `FRONTEND_URL` correta.

1. Solicite recuperação pela tela; confira resposta genérica para LOCAL, GOOGLE e
   endereço inexistente, sem revelar a existência da conta.
2. Na caixa autorizada, abra o link; destino `/reset-password?token=...` na origem configurada.
3. Escolha senha forte e confirmação; após sucesso, faça login com a nova senha.
4. Confira que a senha antiga é rejeitada e o mesmo link não funciona novamente.
5. Repita com token expirado em fixture isolada, token inválido e URL sem token.
6. Simule rede indisponível, remetente não verificado e configuração inválida;
   confira feedback e logs sem tokens, senhas, payloads ou credenciais.

Aprovação: senha/token atômicos, uso único e sem enumeração. Revogação de sessões
anteriores continua proposta na ADR-0005, sem implementação nesta correção.

### TEST-AUDIT-001 — Persistência e visibilidade

Pré-requisitos: migration AuditLog aplicada no banco isolado, admin sintético.

1. Altere um pedido PENDING para PREPARING; abra `/admin/audit-logs`.
2. Confira ator por ID, ação, entidade, horário e resumo anterior/posterior.
3. Gere mais de 20 eventos válidos; navegue próxima/anterior e aplique filtros.
4. Atualize enquanto está em página posterior; confira os eventos mais recentes.
5. Recarregue a página e reinicie a API; confira permanência dos eventos.
6. Teste período vazio/inválido, falha de API com nova tentativa e acesso comum (403).
7. Saia e entre como outro usuário; nenhum registro privado deve permanecer.
8. Em integração isolada, force falha na gravação da auditoria e confirme rollback
   da mutação; não altere banco operacional para simular esse erro.

Aprovação: filtros/cursor consistentes, histórico persistente, DTO mínimo e acesso
administrativo no backend. Confirmação SQL opcional deve selecionar somente os
campos permitidos da entidade sintética, sem imprimir usuários ou credenciais.

### TEST-NOTIFY-001 — Cancelamento e Resend

Pré-requisitos: pedido PENDING/PREPARING de cliente sintético, admin e serviço
simulado; destinatário autorizado para teste real opcional.

1. Cancele como admin; confirme CANCELLED e um evento ORDER_CANCELLED.
2. No mock, confira destinatário proprietário, identificação do pedido e cancelamento.
3. Force transição inválida/conflito/rollback: nenhum e-mail deve ser enviado.
4. Force falha no envio após commit: resposta mantém cancelamento e auditoria;
   log contém código seguro, sem erro bruto do provedor.
5. Somente quando autorizado, repita com Resend real e confira recebimento.

Aprovação: notificação posterior à confirmação, destinatário correto e falha de
envio sem rollback do pedido. Mocks não comprovam recebimento no Resend.

## D. Checklists e evidências por funcionalidade

Cada bloco abaixo deve permanecer independente. Marcar somente com evidência real.

<!-- CHECKLISTS -->

### Pedidos — TEST-ORDERS-001

- [x] Comportamento principal validado em DOM/mocks.
- [x] Cenários de erro HTTP 409/422/500 verificados em DOM.
- [ ] Segurança e autorização verificadas na API real.
- [ ] Persistência validada em PostgreSQL.
- [x] Frontend validado em testes DOM de cards/filtros/confirmação.
- [ ] Responsividade verificada no navegador.
- [x] Testes automatizados selecionados executados.
- [x] Regras de negócio atualizadas.
- [x] Evidências automatizadas registradas.
- [x] Commit realizado: `fb1d1fb`.

### Evidências complementares

### Regressão de sessão montada — TEST-ORDERS-002

Pré-requisitos manuais: duas contas sintéticas, API lenta e tela `/pedidos` aberta.
Inicie alteração como admin A, saia/entre como B antes da resposta e mantenha a
tela montada. A listagem de A deve desaparecer imediatamente; ao liberar a resposta
antiga, nenhum card, toast ou cache de A pode reaparecer. Confirme catálogo público
preservado e pedidos de B isolados. Repetir para erro tardio/cancelamento e refoco.
Validação manual pelo mantenedor permanece pendente.

O teste DOM novo reproduziu duas falhas antes da correção: observer de perfil
desconectado após remover a query `me`, mantendo cards antigos; depois, callback
de mutation relia a geração nova e exibia toast de erro antigo. Agora a limpeza
preserva/zera a query observada de perfil e as mutations usam variáveis/contexto
da geração de origem. O teste verifica retirada dos cards, ausência de feedback
tardio e remoção do cache antigo. Regressão completa frontend após a correção:
**49/49 aprovados**, nove arquivos, `bun --no-env-file run test:run`.
As duas falhas intermediárias foram corrigidas; não foram suprimidas expectativas.

- [x] Troca de sessão e resposta tardia validadas em DOM.
- [x] Cache, feedback e observers verificados no cenário automatizado.
- [x] Regras e ADR-0004 atualizadas; commit `de60165`.
- [ ] Jornada real, persistência e responsividade verificadas pelo mantenedor.

### Regressão administrativa de acessibilidade

A regressão completa após as quatro correções aprovou **107/107 unitários backend**
(`bun --no-env-file run test -- src/tests/unit`, 12 arquivos). Frontend aprovou
47/48; o caso remanescente já falhava antes das alterações: o loading de analytics
era uma região comum, sem semântica de status esperada pelo teste e pelo leitor de
tela. Acrescentado `role="status"` ao elemento existente, sem mudar layout, API,
testes ou configurações. Repetição de `bun --no-env-file run test:run`:
**48/48 aprovados**, nove arquivos. Build frontend aprovado, mantendo aviso de
chunk maior que 500 kB. Typecheck E2E aprovado; jornadas E2E não executadas.

### Cancelamento/notificações — TEST-NOTIFY-001

- [x] Comportamento principal validado em mocks.
- [x] Cenários de erro de escrita/auditoria/envio e estados inválidos verificados.
- [x] Posse, autorização no service, DTO e logs seguros verificados em unitários.
- [ ] Persistência/rollback real validados em PostgreSQL.
- [x] Feedback frontend coberto nos testes de pedidos; recebimento real pendente.
- [ ] Responsividade verificada no navegador.
- [x] Testes automatizados selecionados executados.
- [x] Regras de negócio atualizadas.
- [x] Evidências registradas.
- [x] Commit realizado: `dafc004`.

30/10/2026: `bun --no-env-file run test -- src/tests/unit/orderNotifications.test.ts src/tests/unit/orderStateMachine.test.ts src/tests/unit/emailOutput.test.ts`:
**26/26 aprovados**. Os 12 casos novos de notificação exercitam os dois caminhos
de cancelamento administrativo, evento ORDER_CANCELLED, dono como destinatário,
espera pela confirmação do repository, rejeições de escrita/auditoria, terminais,
autorização/posse/404, falha de envio sem erro bruto e escape HTML.
O corpo usa o identificador completo do pedido. Removidas capturas redundantes
no service; a notificação concentra o tratamento best-effort e o log seguro.
Não houve envio real, teste de domínio Resend nem prova de rollback PostgreSQL.
Backend build e typecheck de testes (`tsc --noEmit -p tsconfig.vitest.json --rootDir .`)
aprovados. `--rootDir .` inclui a configuração Vitest, que fica fora de `src/`,
sem mudar arquivos de configuração nem emitir artefatos de teste.

### Auditoria — TEST-AUDIT-001

- [x] Consulta e apresentação validadas com mocks/DOM.
- [x] Filtros, cursor, erro e nova tentativa verificados em testes.
- [x] Restrição de UI, 403 e isolamento de sessão verificados em DOM; API real pendente.
- [ ] Persistência/reinício/rollback validados em PostgreSQL.
- [x] Frontend validado em DOM.
- [ ] Responsividade verificada no navegador.
- [x] Testes automatizados selecionados executados.
- [x] Regras de negócio atualizadas.
- [x] Evidências registradas.
- [x] Commit realizado: `a9fd249`.

30/10/2026: backend `bun --no-env-file run test -- src/tests/unit/audit.test.ts src/tests/unit/auditQuery.test.ts`:
**21/21 aprovados**. Frontend `bun --no-env-file run test:run -- src/pages/admin/AuditLogs.test.tsx`:
**6/6 aprovados**. Um primeiro ensaio do novo teste clicou no botão ainda desabilitado
durante a consulta; corrigida a espera pelo estado habilitado, sem relaxar expectativas.
Correção: Atualizar retorna à página inicial, descarta cursor e reconsulta cache fresh
preservando filtros. Valores BRL foram corrigidos junto de pedidos.
Migration, SQL de consulta, DTO, `requireAuth`/`requiredAdmin`, `private, no-store`,
callbacks transacionais e invalidações de criação/exclusão/status foram inspecionados.
Não foi comprovado se a migration existe no banco operacional ou se essa era a causa
da falha relatada. Não executar migrations para tentar corrigir ambiente desconhecido.
Mocks confirmam construção/seleção e propagação de erros; não comprovam rollback SQL.

### Recuperação — TEST-AUTH-001

- [x] Comportamento principal validado em mocks/DOM.
- [x] Cenários de erro de configuração/transporte/token inválido verificados com mocks.
- [x] Segurança de link/hash/log e elegibilidade verificadas em unitários.
- [ ] Persistência, expiração/uso único e login reais validados.
- [x] Frontend validado em DOM.
- [ ] Responsividade verificada no navegador.
- [x] Testes automatizados selecionados executados.
- [x] Regras de negócio atualizadas.
- [x] Evidências registradas.
- [x] Commit realizado: `c35ad11`.

30/10/2026: backend `bun --no-env-file run test -- src/tests/unit/passwordReset.test.ts src/tests/unit/emailOutput.test.ts`:
**13/13 aprovados**. Frontend `bun --no-env-file run test:run -- src/pages/forgotPassword/PasswordRecovery.test.tsx`:
**3/3 aprovados**. Repositórios e envio substituídos; nenhuma conexão PostgreSQL/Resend.
Testes verificam link/hash/30 minutos, contas inelegíveis, origem inválida antes de
substituir token, proibição de fallback/HTTP em produção, falha de envio sem erro
bruto, bcrypt e resultado de consumo inválido. DOM verifica token da URL, erro,
nova solicitação e navegação após confirmação. Consumo único, expiração real,
rollback e login novo/antigo precisam das integrações existentes em banco seguro.
Releitura `deletedAt` no repository foi inspecionada; não é prova de execução SQL.

As restrições de remetente/destinatário são externas:
[documentação oficial Resend](https://resend.com/docs/knowledge-base/403-error-resend-dev-domain).
Sem acesso operacional autorizado, não foi confirmado se o domínio real está
verificado. Não declarar essa configuração resolvida ou contornar o provedor.

## E. Evidências e checkpoint

Ambiente inicial: Windows, PowerShell, Node 24.21.0, Bun 1.4.2; 30/10/2026.
Working tree inicialmente limpo; branch solicitada já ativa. Sem banco descartável
confirmado pelo mantenedor. Não executados migrations, testes reais de persistência,
E2E, envio real de e-mail, login Google real, screenshots novas ou deploy.

Execução inicial antes das alterações: backend não executou testes por EPERM no
cache temporário do sandbox; fora dele as suítes selecionadas passaram. Frontend
registrou 8 falhas em 39 testes: sete relacionadas à conversão monetária e uma
à semântica de loading administrativo. Todas foram corrigidas, preservando os testes.

### Resultado consolidado de 30/10/2026

Markdown dos documentos editados aprovado pelo parser Prettier local; destinos
dos links dos novos guia/relatórios conferidos, sem instalar dependências.

| Verificação                                            | Resultado efetivo                                                        |
| ------------------------------------------------------ | ------------------------------------------------------------------------ |
| Backend `bun --no-env-file run test -- src/tests/unit` | 107/107, 12 arquivos, aprovado                                           |
| Frontend `bun --no-env-file run test:run`              | 49/49, nove arquivos, aprovado                                           |
| Backend `bun --no-env-file run build`                  | Aprovado                                                                 |
| Typecheck de testes backend                            | Aprovado (`tsc --noEmit -p tsconfig.vitest.json --rootDir .`)            |
| Frontend `bun --no-env-file run build`                 | Aprovado fora do sandbox; aviso de bundle >500 kB                        |
| Frontend `bun --no-env-file run test:e2e:typecheck`    | Aprovado; não executa jornadas                                           |
| Raiz `bun --no-env-file run check:tooling`             | Aprovado                                                                 |
| `node scripts/quality-gate.mjs --scope all`            | Aprovado manualmente e pelos hooks dos commits                           |
| Integração/E2E/persistência real                       | Bloqueados por ausência de banco descartável, confirmada pelo mantenedor |
| Browser/manual/Resend/Firebase reais                   | Não executados; pendentes de ambiente e validação do mantenedor          |

| Commit    | Etapa                                                |
| --------- | ---------------------------------------------------- |
| `fb1d1fb` | Pedidos, cards e moeda                               |
| `c35ad11` | Recuperação e reset                                  |
| `a9fd249` | Auditoria                                            |
| `dafc004` | Cancelamento/notificação                             |
| `e411940` | Regressão de loading acessível                       |
| `de60165` | Isolamento de tela montada/troca de sessão, ADR-0004 |

O commit documental final tem assunto `docs(qa): record stability checkpoint and validation blockers`;
seu hash deve ser consultado no histórico após a criação. Sem push, merge ou deploy.
Revisão local de segurança/React não equivale a revisão independente ou CI aprovada.

### Correção de pedidos — 30/10/2026

Causas comprovadas: seletor oferecia todos os estados; tela capturava somente
`ApiError`, mas o serviço rejeita `AxiosError`; não havia bloqueio de envios simultâneos
nem reconsulta no erro. `formatCurrency` dividia por 1.000.000 em vez de 100,
apresentando valores incorretos também em carrinho, analytics e auditoria.
Backend já valida máquina de estados e faz CAS (409); foi preservado.

Executados fora do sandbox (restrição EPERM ao renomear cache temporário no backend):
`bun --no-env-file run test -- src/tests/unit/orderStateMachine.test.ts src/tests/unit/audit.test.ts src/tests/unit/emailOutput.test.ts`:
**34/34 aprovados**. Frontend:
`bun --no-env-file run test:run -- src/components/cardPedidos/CardPedidos.test.tsx src/pages/pedidos/Pedidos.test.tsx src/shared/utils/currency.test.ts`:
**21/21 aprovados**. Testes confirmam opções válidas/terminais, espera de confirmação,
bloqueio de segundo envio, filtros, remount/reconsulta com estado do mock,
mensagens de erro e valores BRL. Remount não comprova persistência real no banco.
Fonte da estratégia de invalidação:
[TanStack Query — mutations e invalidação](https://tanstack.com/query/latest/docs/framework/react/guides/invalidations-from-mutations).
Nenhum teste manual, screenshot nova, integração ou e-mail real foi realizado.

Fases 2–5 dependem do checkpoint das quatro correções verificadas e comitadas.
Sobremesas, edição, método de pagamento simulado, dashboard do cliente e tabela com
snapshot geográfico continuam pendentes. Não usar screenshots antigas como evidência
dessas features. Critérios: validação entrada/RBAC, ID preservado e CAS na edição,
PRODUCT_UPDATED transacional, snapshots imutáveis, SIMULATED sem dados de cartão,
leitura privada por usuário/cache de sessão e cidade/UF opcionais sem bloquear checkout.
As decisões e os RFs correspondentes devem ser registrados antes da implementação.

## F. Como testar tudo localmente

1. Prepare e autorize uma base descartável e configure serviços/variáveis locais.
2. Execute quality gate, unitários/DOM, builds e typecheck E2E.
3. Execute integração e E2E somente após conferir as guardas e fixtures.
4. Valide login LOCAL e GOOGLE quando configurado; depois TEST-AUTH-001.
5. Valide catálogo/carrinho/checkout existentes e TEST-ORDERS-001.
6. Execute TEST-AUDIT-001 e TEST-NOTIFY-001, incluindo segurança e sessão.
7. Registre data, resultado, ambiente, commit e evidências sem segredos em cada checklist.
8. Só aprove o checkpoint após resolver regressões críticas; planeje/implemente as
   novas features na ordem do pedido. Nenhum teste manual do mantenedor foi presumido.
