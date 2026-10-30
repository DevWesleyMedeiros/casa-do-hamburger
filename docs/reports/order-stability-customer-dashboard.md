# Estabilidade de pedidos — entrega incremental

Data: 30/10/2026. Repositório solicitado: `DevWesleyMedeiros/casa-do-hamburger`.
Branch usada: `feat/order-stability-customer-dashboard`. HEAD inicial: `9b1ec85`.
Working tree inicialmente limpo; a branch já estava ativa, sem necessidade de criação.

**Resultado: entrega parcial da fase 1, com correções comitadas e validação local
sem banco aprovada. O checkpoint completo está bloqueado.** O mantenedor confirmou
que não existe PostgreSQL descartável preparado/autorizado. Não foram executados
integração, E2E, migrations ou consultas ao banco existente. As fases de novas
funcionalidades não foram iniciadas, respeitando a dependência obrigatória do pedido.
Este relatório não representa aprovação para merge ou conclusão integral do escopo.

## A. Diagnóstico e correções

| Área                | Estado encontrado                                         | Causa comprovada e alteração                                                                                                                                                                                                                                                                                         | Limite da conclusão                                                                                                                           |
| ------------------- | --------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| Status/cards        | Implementado com bugs de UI                               | Seletor oferecia todos os estados; erros Axios eram ignorados por captura exclusiva de ApiError; envios concorrentes não eram bloqueados e erro não revalidava estado. Agora opções respeitam transições, terminais são somente leitura, mutation espera confirmação e reconsulta caches.                            | Máquina do backend/CAS já existiam e foram preservados; concorrência/persistência reais não reexecutadas.                                     |
| Dinheiro            | Implementado com bug                                      | `formatCurrency` dividia centavos por 1.000.000. Corrigido para 100, cobrindo cards, catálogo, carrinho, analytics e auditoria.                                                                                                                                                                                      | Dados persistidos não foram convertidos nem inspecionados.                                                                                    |
| Recuperação/reset   | Implementado, com falhas e dependência de configuração    | A UI mostrava sucesso no finally mesmo em falha de rede/limite. FRONTEND_URL era usada após substituir o token anterior, sem validação local da origem. Agora há erro genérico no transporte e origem validada antes da substituição, sem fallback HTTP/local em produção. Releitura de conta desativada é recusada. | Hash, transação e uso único já existiam. Testes usam mocks; login real novo/antigo, expiração, rollback e Resend continuam pendentes.         |
| Auditoria           | Implementada, com bug de navegação/visibilidade           | Atualizar em página posterior mantinha o cursor e não buscava eventos mais recentes. Agora retorna à primeira página, invalida cache recente e preserva filtros.                                                                                                                                                     | Migration e callbacks transacionais existem no código. Aplicação no banco operacional, reinício e rollback SQL não comprovados.               |
| Cancelamento/e-mail | Implementado, com logs inseguros e cobertura insuficiente | Erro bruto do provedor podia aparecer no console; havia catches redundantes. Tratamento concentrado na notificação com código fixo/ID, corpo com ID completo escapado.                                                                                                                                               | Destinatário proprietário e envio após confirmação já estavam corretos; agora cobertos por regressões unitárias. Entrega real não verificada. |
| Sessão montada      | Implementada com falha de isolamento visual               | Remover a query de perfil desconectava seu observer; tela montada podia manter pedidos da conta anterior. Callbacks também podiam usar a geração de uma renderização nova. Preservado observer de `me` com conteúdo zerado; mutations capturam geração/chave de origem.                                              | Teste DOM reproduziu as duas falhas e passou após correção. Cookie/backend não foram substituídos; jornada real aguarda E2E.                  |
| Loading analytics   | Falha preexistente de acessibilidade                      | Região de loading não tinha semântica de status. Adicionado role correspondente, mantendo o teste existente.                                                                                                                                                                                                         | Validado em DOM, sem screenshot/browser real.                                                                                                 |

Hipóteses **não comprovadas**: migration de auditoria ausente no banco do mantenedor;
remetente/domínio Resend não verificado no ambiente atual; falha de persistência
como causa do problema de status relatado. Não se alterou ambiente externo para
tentar confirmar essas hipóteses.

## B. Implementação, contratos e pendências

Arquivos de produção relevantes:

- Pedidos/UI: `front-end/src/pages/pedidos/Pedidos.tsx`,
  `front-end/src/components/cardPedidos/CardPedidos.tsx`, `front-end/src/types/Order.ts`.
- Moeda: `front-end/src/shared/utils/currency.ts`.
- Sessão: `front-end/src/shared/services/session.ts`.
- Recuperação: `back-end/src/services/passwordReset.service.ts`,
  `back-end/src/repositories/passwordResetToken.repository.ts`,
  `back-end/src/shared/utils/passwordResetUrl.ts`,
  `front-end/src/pages/forgotPassword/ForgotPassword.tsx`.
- Auditoria: `front-end/src/pages/admin/AuditLogs.tsx`.
- Notificação: `back-end/src/services/orderServices/order.service.ts` e
  `back-end/src/services/orderServices/orderNotification.service.ts`.
- Loading: `front-end/src/pages/admin/Analytics.tsx`.

Testes novos/alterados:

- `front-end/src/pages/pedidos/Pedidos.test.tsx`.
- `front-end/src/components/cardPedidos/CardPedidos.test.tsx`.
- `front-end/src/pages/forgotPassword/PasswordRecovery.test.tsx`.
- `front-end/src/pages/admin/AuditLogs.test.tsx`.
- `back-end/src/tests/unit/passwordReset.test.ts`.
- `back-end/src/tests/unit/auditQuery.test.ts`.
- `back-end/src/tests/unit/orderNotifications.test.ts`.

Sem novas dependências, mudanças em lockfiles, schema Prisma, migrations ou
configurações externas. Contratos HTTP/DTO permanecem os existentes: atualização
`PATCH /orders/:id/status`, cancelamento `POST /orders/:id/cancel`, recuperação
`POST /auth/forgot-password`, reset `POST /auth/reset-password` e consulta protegida
`GET /admin/audit-logs`. Geração/chave de mutation são controles locais e não são
enviados como campos adicionais ao backend. Frontend trata 401/403/404/409/422 e
falhas genéricas, sem transformar falha em sucesso.

Regras afetadas: RF-09/35/37/38/39/40/45/56/57; RN-AUTH-13–16,
RN-ORDER-05/06, RN-DTO-04, RNF-10/14/20/27. Atualizadas notas de comportamento
em `REGRAS_DE_NEGOCIO.md`, sem promover selos de aprovação com base apenas em mocks.
ADR-0004 atualizada para observers/contexto de mutations. ADR-0005 continua proposta;
não há revogação de sessões antigas após reset nem refresh tokens novos.

Situação das novas funcionalidades, somente diagnosticadas nesta fase:

| Feature solicitada                | Situação encontrada / próximo trabalho após checkpoint                                                                                                                                                                                                     |
| --------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Sobremesas                        | Ausente nos filtros, formulário e enum Zod de criação; persistência de categoria é string. Planejar extensão compatível, sem recriar categorias antigas.                                                                                                   |
| Edição de produtos                | Ausente em rotas e cards; criação/listagem/exclusão existentes. Exigirá CAS/versionamento, PRODUCT_UPDATED transacional e teste de snapshots.                                                                                                              |
| Método de pagamento               | Payment/SIMULATED existem; método selecionável ausente. Planejar contrato e migration sem cartão/cobrança/SDK Stripe.                                                                                                                                      |
| Dashboard do cliente              | Histórico privado e cards existentes; dashboard de resumo somente leitura ainda ausente. Reutilizar consulta/cache privado e preservar cancelamento existente na API.                                                                                      |
| Tabela administrativa e cidade/UF | Analytics e cards existentes; tabela detalhada e snapshots geográficos ausentes. User.cep é nullable, mas cadastro LOCAL exige CEP no schema atual: divergência a reconciliar explicitamente na fase arquitetural. Não alterar silenciosamente essa regra. |

Novos RFs/ADRs dessas features devem ser definidos e comitados **depois** do
checkpoint e **antes** das implementações. Não foram criadas decisões prematuras
para aparentar avanço sobre uma dependência bloqueada.

## C. Qualidade e segurança

Ambiente: Windows/PowerShell, Node 24.21.0, Bun 1.4.2, dependências locais existentes
conforme manifests/lockfiles. Não foi feita instalação/atualização de dependências.

| Diretório    | Comando executado                                                                   | Resultado                                                                           |
| ------------ | ----------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| `back-end/`  | `bun --no-env-file run test -- src/tests/unit`                                      | 107/107, 12 arquivos, aprovado; pretest/lint também aprovado                        |
| `front-end/` | `bun --no-env-file run test:run`                                                    | 49/49, nove arquivos, aprovado após correções                                       |
| `back-end/`  | `bun --no-env-file run build`                                                       | Aprovado                                                                            |
| `back-end/`  | `node node_modules/typescript/bin/tsc --noEmit -p tsconfig.vitest.json --rootDir .` | Aprovado; inclui configuração fora de src, sem editar tsconfig                      |
| `front-end/` | `bun --no-env-file run build`                                                       | Aprovado fora do sandbox; chunk principal 636,82 kB (199,79 kB gzip), aviso >500 kB |
| `front-end/` | `bun --no-env-file run test:e2e:typecheck`                                          | Aprovado; somente tipagem                                                           |
| Raiz         | `bun --no-env-file run check:tooling`                                               | Aprovado                                                                            |
| Raiz         | `node scripts/quality-gate.mjs --scope all`                                         | Aprovado; lint/formatação dos pacotes, compartilhados e sintaxe do hook             |

Markdown editado aprovado pelo parser Prettier local; links dos novos documentos
conferidos quanto à existência dos destinos, sem instalação de dependências.

O hook executou o quality gate também nos commits desta entrega. Isso verifica
árvore de trabalho; testes/builds foram executados separadamente. O resultado
local não certifica CI remota. Foram aplicados Prettier apenas aos arquivos de
código alterados e ao guia/relatório novos; Markdown histórico não foi reformado
globalmente. Documentos editados são analisados pelo parser local antes da entrega.

Falhas intermediárias registradas:

1. Backend no sandbox: EPERM em rename de cache temporário antes dos testes.
   Repetição fora do sandbox aprovada, sem autorizar/conectar banco.
2. Baseline frontend: 8 falhas/39 testes, sete causadas por moeda e uma por loading.
   Corrigidas implementações, sem reduzir expectativas ou desabilitar testes.
3. Teste novo de auditoria clicou durante loading; corrigida a espera pelo botão habilitado.
4. Teste novo de sessão reproduziu cards antigos e depois toast tardio. Corrigidos
   observer/contexto, mantendo o teste; regressão final 49/49.
5. Um build no sandbox ficou sem progresso e foi interrompido; a execução
   definitiva fora do sandbox aprovou, sem contar a interrupção como aprovação.

Revisão de segurança/React focada nos diffs e fluxos tocados: origem do reset
validada antes de alterar token; anti-enumeração mantida; sem novos campos de
perfil/tokens em DTO; cookie httpOnly, autorização/posse, schemas e CAS existentes
preservados; dados antigos não reaparecem em tela/cache/feedback da conta seguinte;
mensagens de erro não exibem payload do provedor; HTML do e-mail escapado;
sem atualização otimista de status ou cálculo financeiro confiado ao navegador.
Não houve mudança de queries transacionais, política CSRF, uploads ou dados de cartão.
Não é auditoria completa de dependências, pentest, revisão independente ou prova SQL.

Bloqueados/não executados: integração com limpeza, E2E real, teste manual/browser,
recebimento Resend, login Firebase real, responsividade visual e screenshots novas.
Não foi gerada autorização de banco, infraestrutura, migração ou dado fictício em produção.
Riscos remanescentes: comportamento SQL/rollback/concorrência precisa do banco seguro;
entrega de e-mail continua best-effort sem retry persistente; domínio/remetente são
dependências operacionais; aviso de bundle grande; revogação após reset pendente da ADR-0005.

## D. Documentação

- [README](../../README.md): nota de estabilidade/limites e correção de alegações de
  CRUD completo, verificação de e-mail, refresh e ambiente local.
- [Regras de negócio](../architecture/REGRAS_DE_NEGOCIO.md): comportamento das correções.
- [ADR-0004](../architecture/adr/0004-concorrencia-dados-e-fronteiras-de-sessao.md): sessão montada.
- [Guia obrigatório](../qa/GUIA_VALIDACAO_FUNCIONALIDADES.md): preparação, comandos,
  roteiros positivos/negativos, critérios, evidências, checklists e commits.
- [Descrição de PR preparada](PR-order-stability.md): base `develop`; PR não publicado.
- Screenshots existentes em `front-end/public/screenshots/` e relatórios anteriores
  permanecem históricos. Nenhuma imagem antiga foi apresentada como prova destas correções.

Os arquivos de revisão `.codex/agents/code-review-agent.toml` e
`.claude/agents/code-review-agent.md`, mencionados no AGENTS.md, não foram encontrados
neste checkout. As instruções compartilhadas e skills disponíveis foram consultadas;
isso não foi usado como motivo para dispensar revisão ou testes.

## E. Git e sequência

| Hash      | Assunto                                                       |
| --------- | ------------------------------------------------------------- |
| `fb1d1fb` | `fix(orders): synchronize state transitions and UI feedback`  |
| `c35ad11` | `fix(auth): repair password recovery and reset flow`          |
| `a9fd249` | `fix(audit): restore persistent audit log visibility`         |
| `dafc004` | `fix(notifications): validate order cancellation emails`      |
| `e411940` | `fix(admin): announce analytics loading status`               |
| `de60165` | `fix(session): isolate mounted orders during account changes` |

O fechamento documental usa `docs(qa): record stability checkpoint and validation blockers`;
seu hash é informado no retorno final após a criação. Não houve push, troca de branch,
merge, workflow remoto ou deploy. O estado final do working tree é conferido após
esse commit e informado ao mantenedor; este texto não antecipa uma verificação futura.

## F. Como testar tudo localmente

Siga o [Guia de Validação](../qa/GUIA_VALIDACAO_FUNCIONALIDADES.md).
Primeiro execute as verificações sem banco. Depois prepare/autorize PostgreSQL
descartável e confira destino, variáveis e guardas; só então migrations revisadas,
fixtures, integração e Playwright. No navegador, valide login, recuperação/reset,
catálogo/carrinho/checkout, transições/cards, auditoria e cancelamento/notificação,
incluindo troca de conta com requisição pendente. Registre responsividade e evidências
sem segredos. Aprovação manual do mantenedor continua pendente.

Somente após fechar essas validações e eventuais correções, seguir para requisitos,
critérios e ADRs das features novas, com commit arquitetural anterior à implementação.
