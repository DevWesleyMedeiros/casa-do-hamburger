# 📄 Documento de Regras de Negócio — Casa do Hambúrguer

> **Tipo de documento:** Especificação de Requisitos + Regras de Negócio (BRD/SRS)
> **Projeto:** Casa do Hambúrguer — Sistema de Pedidos para Hamburgueria (E-commerce de Food Service)
> **Natureza:** Boilerplate reutilizável para aplicações de e-commerce/pedidos
> **Versão:** 2.1.5
> **Status:** Reconciliação documental de 29/10/2026 com o código atual: segurança, dashboard RF-44, testes, guarda de banco e automação de qualidade. RF-44 e a validação final das correções de concorrência permanecem 🟡; refresh token, revogação após reset, pagamento real e demais recursos ausentes continuam 🔵. Consulte a seção 14.5 para distinguir implementação inspecionada, resultados registrados em relatórios e verificações desta revisão. As notas antigas do changelog são históricas.

---

## 0. Nota Metodológica

Este documento nasceu de forma **retroativa** (_reverse requirements engineering_) e passou por uma primeira rodada de validação com o mantenedor do projeto. A partir da v1.1.0, ele passa a ser tratado como **fonte única de verdade**: toda nova feature, fix ou refatoração deve referenciar um item daqui, e todo PR que muda comportamento deve atualizar este arquivo
no mesmo commit (ver Seção 15 — Governança e Gatilhos de Revisão).

Selos de status:

| Selo                   | Significado                                                    |
| ---------------------- | -------------------------------------------------------------- |
| 🟢 **Implementado**    | Já existe no código, confirmado pelo mantenedor                |
| 🟡 **Em andamento**    | Parcialmente implementado ou próximo passo imediato do backlog |
| 🔵 **Proposto (MVP+)** | Sugestão de arquiteto para o boilerplate ficar completo        |

Nesta atualização, cada alteração de selo tem evidência nos caminhos citados. A presença
de código ou de uma suíte não comprova sua execução, cobertura integral, aprovação remota
ou deploy. Pendências de validação permanecem explícitas; não se altera a regra pretendida
para justificar a implementação existente.

---

## 📋 Changelog

| Versão | Data              | Mudança                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| ------ | ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 2.1.5  | 23/12/2026        | RF-45 documenta `actorName` como nome do administrador registrado no evento; a migration preenche nomes legados recuperáveis e identifica os restantes antes de exigir valor não nulo.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| 2.1.4  | 29/10/2026        | RF-45 persistente com gravação transacional, consulta protegida e interface responsiva; corrigidos entrada/apresentação monetária e navegação mobile. Registros legados não foram convertidos. Evidências locais e limites no relatório RF-45.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| 2.1.3  | 29/10/2026        | Status reconciliados com o código: RN-AUTH-04/13 e RN-DTO-05 🟢; RNF-11/20 e RN-DATA-05 🟡 por entrega parcial. RF-44 detalhado como implementado em validação; RF-42 alinhado à edição de produtos ainda ausente. Atualizadas referências aos DTOs, testes Playwright, CI E2E, hook, quality gate e guarda de banco. Resultados históricos não foram tratados como verificações executadas nesta revisão.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| 2.1.2  | 28/10/2026        | Correções de atomicidade/concorrência, isolamento de caches privados, conta/privilégio atual na autenticação, vínculo Google sem sobrescrita e escape de HTML. Guarda de banco descartável adicionada. Integração e revogação de sessões após reset continuam pendentes (ADR-0004/0005 e relatório desta data).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| 2.1.0  | _(data do merge)_ | Implementado o Módulo de Pedidos completo (RF-32 a RF-40): checkout com Snapshot Pattern (nome, preço e imagem), máquina de estados de 5 status (`PENDING\|PREPARING\|READY\|DELIVERED\|CANCELLED`), entidade `Payment` (simulada, RF-46 continua roadmap), checagem de posse (RN-ORDER-06, mitigação IDOR) e cancelamento com janela de tempo (RF-40). RF-39 (notificação por e-mail via Resend) implementado nesta mesma rodada.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| 1.8.1  | 06/09/2026        | **Auditoria pós-merge da branch `feat/RF051-055-login-google-firebase` → `develop`** (PR #24, commit único `904710e`, squash merge em 05/09/2026 — o nome real da branch e o nome citado na v1.8.0 (`feat/google-oauth-implementation`) divergem; o histórico do repositório confirma `feat/RF051-055-login-google-firebase (#24)`). **Confirmado no código:** RF-51 a RF-55 estão de fato implementados — `googleAuth.service.ts` verifica o Firebase ID Token via `firebase-admin` (`verifyFirebaseIdToken`), `schema.prisma` tem `password` opcional + enum `AuthProviders (LOCAL\|GOOGLE)` + `googleId`/`firebaseUid`, o vínculo automático de conta usa `prisma.user.upsert` (atômico) com gate por `email_verified` (RN-AUTH-11), e a sessão é emitida com o mesmo `signSessionJwt`/cookie do login local (RF-55), inclusive `sameSite`/`secure` agora alinhados também com `clearAuthCookie.ts`. Rate limiting dual camada confirmado (IP via `googleAuthBroadLimiter` na rota + UID via `googleAuthTargetedStore` no service). Nenhum PII (e-mail, uid, token) aparece nos `console.log`/`console.error` do fluxo. **Porém a v1.8.0 só girou o selo das 5 linhas de RF-51 a RF-55 — as regras de suporte não foram atualizadas junto**, o que é a causa da inconsistência de selos apontada pelo mantenedor: **RN-AUTH-10, RN-AUTH-11, RN-AUTH-12 e RN-CRYPT-05** permaneciam 🔵 mesmo com a regra já implementada e verificada no código — promovidas a 🟢 nesta versão. **RN-AUTH-08 e RN-AUTH-09, e RNF-23/24/25, não foram apenas re-selados: o _texto_ delas ainda descrevia a Opção A rejeitada pela ADR-0003 (Authorization Code Flow + PKCE, `google-auth-library`, troca de `code` por `id_token` com `CLIENT_SECRET`)** — mecanismo que nunca chegou a ser construído; o que existe de fato é Firebase Authentication no client + Firebase Admin SDK no backend. Texto reescrito para refletir a Opção D (já formalizada na ADR-0003 revisada) e diagrama de sequência 9.3 redesenhado (não usava mais `code`/PKCE/CLIENT_SECRET, e sim `idToken` do Firebase). ERD (Seção 7) corrigido: `providerId` (nunca existiu) trocado por `googleId`/`firebaseUid` (campos reais), `provider`/`emailVerified` deixam de ser "proposto". OWASP A07 (Seção 11) atualizado. **Achados não bloqueantes, registrados como dívida técnica leve:** (1) `back-end/.env.example` e `front-end/.env.example` ainda têm o Project ID do Firebase com o mesmo typo já corrigido no `.env` real (`hambuguer` em vez de `hamburguer`) — não afeta produção, mas induz erro em quem copiar o exemplo; (2) `googleAuth.test.ts` não está mais com `describe.skip` (o bug #47 de dependência circular parece ter sido resolvido pelo commit que extraiu `googleAuthTargetStore.ts` para arquivo próprio), mas o comentário `TODO(#47)` no arquivo ainda descreve o bug como não resolvido — não executei a suíte, então não posso confirmar se ela passa, só que estruturalmente ela roda; (3) `googleAuthController.loginWithGoogle` lança `Error` genérico (não `AppError`) se `idToken` vier vazio — inconsistente com o padrão do resto do projeto, embora `validateBody(googleAuthSchema)` já bloqueie essa entrada antes de chegar ao controller. |
| 1.7.0  | 27/08/2026        | **Auditoria pós-merge da branch `feat/RF09-recuperacao-senha` → `develop`** (PR #22, + 2 commits de correção: `ac176ea`, `8b99ebd`). Confirmado no código: `forgot-password` está correto e completo (token opaco SHA-256, resposta genérica anti-enumeração RN-AUTH-15, rate limit dedicado, e-mail via Resend). **Bug crítico encontrado em `reset-password`**: `userRepository.updatePasswordHash` grava no campo `passwordHash`, mas `schema.prisma` nunca foi migrado de `password` para `passwordHash` — o campo não existe no model `User`. A causa raiz é _drift_ entre este documento (que já descrevia `passwordHash` no ERD desde a v1.2.0) e o schema real, que ficou para trás. Resultado previsto: `prisma.user.update` lança erro de validação no caminho feliz do reset. Agrava o problema o fato de `passwordReset.controller.ts` ser o único controller do projeto que **não** usa o wrapper `asyncHandler` — logo esse erro não chega ao `errorHandler` global e a requisição trava sem resposta (a rota de token inválido/expirado, que não toca nesse campo, responde normalmente). Como efeito colateral, `passwordResetTokenRepository.markAsUsed` roda em paralelo (`Promise.all`) e pode marcar o token como usado mesmo com a senha não alterada — token "queimado" sem a troca ter ocorrido. **RF-56** (uso único/expiração) mantido 🟡 por causa desse efeito colateral. **RF-57** (bloqueio de contas Google) tem a regra de negócio implementada em `passwordReset.service.ts` (`user.provider === 'GOOGLE'`), mas o cadastro real grava `provider: 'local'` (minúsculo, sem enum) — convenção de capitalização ainda não formalizada, mantido 🟡. Primeira suíte de testes de integração do projeto para este fluxo foi adicionada (`back-end/src/tests/integration/passwordReset.test.ts`, 7 casos) — porém **3 dos 7 casos referenciam campos inexistentes** (`user.passwordHash` em vez de `user.password`; `providerId`, que não existe no schema) e tendem a falhar se executados contra o Prisma Client real, não apenas contra o schema. Identificado também scaffolding não-documentado e não-consumido: model `EmailVerificationToken` + `emailVerificationTokenRepository` + `userRepository.markEmailAsVerified` foram adicionados ao schema/repositórios nesta mesma branch, mas **nenhuma rota/controller os usa** — dívida técnica sem RF correspondente, registrada aqui até virar feature real ou ser removida. Nenhuma mudança de escopo no `forgot-password`; RF-09 permanece 🟡 (não promovido a 🟢) até o bug de `reset-password` ser corrigido e a suíte de testes rodar verde                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| 1.6.0  | 19/08/2026        | **RF-09** (recuperação de senha via e-mail) entra em desenvolvimento na Sprint 2 (🔵→🟡): fluxo `forgot-password`/`reset-password` com token opaco (hash SHA-256, expira em 30min, uso único). Novos requisitos que a feature arrasta, ainda não previstos no documento: **RF-56** (uso único/expiração do token), **RF-57** (bloqueio do fluxo para contas `provider=GOOGLE`, que não possuem `passwordHash` local — RN-AUTH-10), **RNF-27** (provedor de e-mail transacional dedicado, ex. Resend, nunca SMTP hardcoded), **RN-AUTH-13/14/15** (Seção 6.1: token opaco+hash, expiração/uso único, resposta genérica anti-enumeração — mesma diretriz de US-02/RF-12). Novo model `PasswordResetToken` adicionado ao ERD (Seção 7). Backlog e Sprint 2 abertos no Trello (board `projeto-casa-do-hamburguer`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| 1.0.0  | 19/07/2026        | Documento inicial, gerado por engenharia reversa de requisitos                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| 1.1.0  | 20/07/2026        | Seção 12 (pontos em aberto) respondida pelo mantenedor; adicionado Módulo de Pagamento (3.6/6.9); adicionadas roles futuras `ATTEND`/`DELIVER`; adicionadas Seção 14 (Estratégia de Testes) e Seção 15 (Governança e Gatilhos de Code Review)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| 1.2.0  | 25/07/2026        | Proposta (🔵) de login via **Google OAuth 2.0** como alternativa ao login local: RF-51 a RF-55 (3.1), RNF-23 a RNF-25 (4), US-11 (5), RN-AUTH-08 a RN-AUTH-12 (6.1), RN-CRYPT-05 (6.2); ERD atualizado com `provider`/`providerId`/`emailVerified` e `passwordHash` opcional (7); novo diagrama de sequência 9.3; ver **ADR-0003** (a ser criada, registro da decisão arquitetural)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| 1.3.0  | 28/07/2026        | **RF-12** e **RNF-06** concluídos (🟡→🟢): implementado rate limiting em duas camadas (broad por IP + targeted por IP/e-mail) nas rotas `/auth/login` e `/auth/register`, com `trust proxy` configurado para o proxy reverso da Railway e cobertura de testes de integração (Vitest + Supertest). Corrigida, na mesma branch, uma violação pré-existente de **US-02**: o serviço de login retornava mensagens distintas para "e-mail não encontrado" e "senha incorreta", permitindo enumeração de usuários — unificado para uma mensagem genérica ("Credenciais inválidas"), conforme já previsto na nota de segurança da própria US-02                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| 1.4.0  | 14/08/2026        | Auditoria de segurança "vibe coding" (5 falhas mais comuns em app gerado por IA): corrigida contradição entre a Seção 11 (A05 marcado 🟢 citando Helmet) e **RNF-08** (Helmet ainda 🔵) — A05 rebaixado para 🟡 até RNF-08 fechar; adicionada **Seção 6.11** documentando a ausência de RLS/defesa em camada de banco como risco aceito consciente (projeto é Postgres puro via Prisma, não Supabase/Firebase) e formalizando **RNF-26** e **RN-SEC-01 a 03** (defesa em profundidade, sanitização de saída, scanner de segredos no CI); Seção 14.2 atualizada com Gitleaks/TruffleHog; reforço de nota em **RN-ORDER-06** (checagem de posse deve nascer junto do checkout, não depois)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| 1.5.0  | 19/08/2026        | **RN-DTO-01** concluído (🔵→🟢): `toUserDTO` (`dtos/user.dto.ts`) aplicado como mapper obrigatório em `login`, `register` e `/me`, removendo `password`/`cep` de toda resposta de `User`. Nova regra **RN-DTO-06** 🟢: payload do JWT separado do perfil via `toJwtPayloadDTO` (`id`+`admin` apenas — sem `name`/`email`), corrigindo exposição de PII decodificável no cookie de sessão de 7 dias. **RN-DTO-03** avançou parcialmente (User concluído; `Product`/`Order` DTOs seguem pendentes, mantido 🟡). Corrigido bug em `authMiddlewares.ts`: catch-all ausente no bloco de verificação do JWT (`JWEInvalid` não corresponde a nenhum erro real de `jwtVerify`, deixando requests com token inválido sem resposta — travadas até timeout)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |

---

## 1. Visão Geral do Produto

### 1.1 Elevator Pitch

> "Casa do Hambúrguer é uma plataforma web de pedidos para uma hamburgueria, onde clientes
> navegam pelo cardápio, montam um carrinho, finalizam pedidos e acompanham seu status
> enquanto administradores gerenciam o catálogo de produtos e o fluxo operacional dos pedidos."

### 1.2 Objetivo de Negócio

Servir como **boilerplate mestre** para qualquer aplicação futura no modelo _catálogo → carrinho → pedido → acompanhamento_, com autenticação robusta, RBAC e arquitetura em camadas replicável
(ex.: farmácia, pet shop, marketplace de serviços). Escopo confirmado: **loja única** — sem suporte a multi-tenancy (ver RN-TENANT-01, Seção 6.10).

### 1.3 Stack Tecnológica 🟢

| Camada                     | Tecnologias                                                                                            |
| -------------------------- | ------------------------------------------------------------------------------------------------------ |
| **Frontend**               | React, TypeScript, Vite, Tailwind CSS v4, Zustand, TanStack Query, React Hook Form, Zod, Axios, Sonner |
| **Backend**                | Node.js, Express, Bun (runtime/tooling), Prisma ORM, Zod, JWT (`jose`), bcrypt                         |
| **Banco de Dados**         | PostgreSQL (hospedado na Neon)                                                                         |
| **Armazenamento de mídia** | Cloudinary (upload + transformação de imagens)                                                         |
| **Infraestrutura**         | Vercel (frontend), Railway (backend), Neon (database)                                                  |
| **Versionamento**          | Git / GitHub — fluxo `feature/* → develop → main` com proteção de branch                               |

### 1.4 Identidade Visual 🟢

| Token             | Cor       | Uso                                            |
| ----------------- | --------- | ---------------------------------------------- |
| `--color-bg`      | `#161410` | Fundo (tema escuro)                            |
| `--color-primary` | `#C41E00` | Ação primária / destaque (vermelho hambúrguer) |
| `--color-accent`  | `#F2DAAC` | Texto/detalhes (tom pão brioche)               |

---

## 2. Stakeholders e Personas

| Persona                | Papel                                        | Objetivo Principal                                                                                             | Status |
| ---------------------- | -------------------------------------------- | -------------------------------------------------------------------------------------------------------------- | ------ |
| **Cliente (Guest)**    | Visitante não autenticado                    | Navegar pelo cardápio, decidir se cria conta                                                                   | 🟢     |
| **Cliente (Customer)** | Usuário autenticado, role `USER`             | Montar carrinho, finalizar pedido, acompanhar status                                                           | 🟢     |
| **Administrador**      | Usuário autenticado, role `ADMIN`            | Gerenciar produtos, visualizar/gerenciar todos os pedidos                                                      | 🟢     |
| **Atendente**          | Usuário autenticado, role `ATTEND` (futura)  | Operar o fluxo de pedidos no balcão/cozinha (aceitar, preparar, marcar pronto) sem acesso à gestão de catálogo | 🔵     |
| **Entregador**         | Usuário autenticado, role `DELIVER` (futura) | Visualizar pedidos com status `READY` atribuídos a si e marcar como `DELIVERED`                                | 🔵     |
| **Desenvolvedor**      | Mantenedor do boilerplate                    | Reaproveitar a base em projetos futuros                                                                        | 🟢     |

> ✅ **Confirmado (Seção 12, pergunta 1):** hoje existem apenas `USER` e `ADMIN`.
> `ATTEND` e `DELIVER` estão no roadmap. Ver a Seção 6.3 para a proposta de permissões granulares dessas duas roles futuras.

---

## 3. Requisitos Funcionais (RF)

### 3.1 Módulo de Autenticação e Conta

Estabilidade de RF-09/56/57 (30/10/2026, em validação): o link deve usar somente
a origem HTTP(S) válida de FRONTEND_URL, com HTTPS obrigatório em produção e
destino `/reset-password`. Validar configuração antes de substituir tokens ativos.
Contas desativadas permanecem inelegíveis também na releitura transacional.
Resposta de recuperação aceita continua genérica para conta elegível, inexistente
ou Google; falha de transporte/limite na UI mostra erro genérico, sem sucesso falso.
Logs de falha de envio usam código fixo sem token ou erro bruto do provedor.
Mocks/DOM e limitações estão no Guia de Validação; selos permanecem em validação.

| ID           | Requisito                                                                                                                                                                                                                                                                                                             | Status                                                                                                                        |
| ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| RF-01        | O sistema deve permitir cadastro de novo usuário com nome, e-mail e senha                                                                                                                                                                                                                                             | 🟢                                                                                                                            |
| RF-02        | A senha deve ser armazenada apenas como hash (bcrypt), nunca em texto puro                                                                                                                                                                                                                                            | 🟢                                                                                                                            |
| RF-03        | O sistema deve permitir login via e-mail e senha                                                                                                                                                                                                                                                                      | 🟢                                                                                                                            |
| RF-04        | Após login, o sistema deve emitir um JWT assinado (via `jose`) e persistir em cookie `httpOnly`                                                                                                                                                                                                                       | 🟢                                                                                                                            |
| RF-05        | O sistema deve restaurar a sessão do usuário ao recarregar a página (bootstrap de sessão)                                                                                                                                                                                                                             | 🟢                                                                                                                            |
| RF-06        | O sistema deve permitir logout, invalidando o cookie de sessão                                                                                                                                                                                                                                                        | 🟢                                                                                                                            |
| RF-07        | O sistema deve impedir cadastro com e-mail já existente                                                                                                                                                                                                                                                               | 🟢                                                                                                                            |
| RF-08        | O sistema deve validar formato de e-mail e força mínima de senha no cadastro                                                                                                                                                                                                                                          | 🟢                                                                                                                            |
| RF-09        | Recuperação de senha via e-mail, com atualização da senha e consumo do token atômicos                                                                                                                                                                                                                                 | 🟡 Fluxo implementado em `passwordReset.service.ts` e `passwordResetToken.repository.ts`; validação final conforme seção 14.5 |
| RF-10        | O sistema deve permitir edição de dados de perfil (nome, avatar)                                                                                                                                                                                                                                                      | 🟢                                                                                                                            |
| RF-11        | O sistema deve suportar renovação de token via refresh token (rotação de sessão)                                                                                                                                                                                                                                      | 🔵                                                                                                                            |
| RF-12        | O sistema deve registrar tentativas de login falhas para fins de rate limiting sem persistência auditável                                                                                                                                                                                                             | 🟢                                                                                                                            |
| RF-56        | Token de redefinição de uso único, expiração de 30 minutos e emissão/consumo protegidos contra concorrência                                                                                                                                                                                                           | 🟡 Transação, lock e regressões de concorrência presentes; validação final conforme seção 14.5                                |
| RF-57        | Contas GOOGLE sem senha local não solicitam reset local; conta LOCAL vinculada ao Google preserva o método local                                                                                                                                                                                                      | 🟡 Checagens e vínculo sem remover senha LOCAL implementados; validação final conforme seção 14.5                             |
| RN-AVATAR-01 | O avatar do usuário autenticado pode ser definido/atualizado independentemente do provider. Avatares locais são persistidos via Cloudinary; contas Google podem utilizar a foto proveniente da identidade Google verificada. Quando o usuário possuir avatar próprio, ele deve ter prioridade sobre a foto do Google. | 🟢                                                                                                                            |
| RF-51 🆕     | O sistema deve permitir login/cadastro via **Google OAuth 2.0** ("Entrar com Google") como alternativa ao login local por e-mail/senha                                                                                                                                                                                | 🟢                                                                                                                            |
| RF-52 🆕     | O backend deve verificar o `id_token` retornado pelo Google (assinatura, `aud`, `iss`, `exp`) antes de criar qualquer sessão — nunca confiar em dados de identidade enviados diretamente pelo frontend                                                                                                                | 🟢                                                                                                                            |
| RF-53 🆕     | Contas criadas via Google devem ser persistidas com `provider=GOOGLE` e `password` nulo; contas locais mantêm `provider=LOCAL`                                                                                                                                                                                        | 🟢                                                                                                                            |
| RF-54 🆕     | Se já existir conta local com o mesmo e-mail do login Google **e** o Google reportar `email_verified=true`, o sistema deve vincular automaticamente as contas em vez de criar um cadastro duplicado                                                                                                                   | 🟢                                                                                                                            |
| RF-55 🆕     | Independente do provider usado na autenticação (local ou Google), a emissão da sessão (cookie `httpOnly` com JWT) deve seguir exatamente o mesmo mecanismo já usado hoje (RF-04)                                                                                                                                      | 🟢                                                                                                                            |

### 3.2 Módulo de Catálogo de Produtos

| ID    | Requisito                                                                                                                                                          | Status                                                                                                  |
| ----- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------- |
| RF-13 | O sistema deve listar produtos disponíveis publicamente (sem autenticação)                                                                                         | 🟢                                                                                                      |
| RF-14 | Apenas administradores podem criar produtos (`POST /products`, rota protegida)                                                                                     | 🟢                                                                                                      |
| RF-15 | Um produto pode ter múltiplas imagens, armazenadas em tabela relacional `ProductsImage`                                                                            | 🟢                                                                                                      |
| RF-16 | Upload de imagem deve validar o tipo real do arquivo por _magic bytes_, não apenas extensão/MIME declarado                                                         | 🟢                                                                                                      |
| RF-17 | Imagens devem ser enviadas via streaming (`Readable.from(buffer).pipe(uploadStream)`) para o Cloudinary, sem salvar em disco local                                 | 🟢                                                                                                      |
| RF-18 | Variações de tamanho de imagem (thumbnail, card, detail) devem ser geradas via parâmetros de transformação de URL do Cloudinary, não por múltiplos uploads físicos | 🟢                                                                                                      |
| RF-19 | Administradores devem poder editar e excluir produtos (soft delete recomendado)                                                                                    | 🟡 Exclusão física implementada; edição e soft delete de produtos ausentes nas rotas/repositório atuais |
| RF-20 | O sistema deve suportar categorização de produtos (atributo `category` na tabela `Product`)                                                                        | 🟢                                                                                                      |
| RF-21 | O sistema deve suportar produtos com estoque/disponibilidade controlada (flag `isAvailable`)                                                                       | 🟡                                                                                                      |
| RF-22 | O sistema deve suportar produtos configuráveis (ex.: ponto da carne, adicionais)                                                                                   | 🔵                                                                                                      |

> ✅ **Confirmado (Seção 12, pergunta 6):** a categoria já existe como atributo direto na tabela `Product` — não é uma tabela relacional separada. RF-20 e o ERD (Seção 7) foram corrigidos para refletir isso.

### 3.3 Módulo de Carrinho

| ID    | Requisito                                                                                                                                        | Status |
| ----- | ------------------------------------------------------------------------------------------------------------------------------------------------ | ------ |
| RF-23 | Usuário autenticado pode adicionar produto ao carrinho                                                                                           | 🟢     |
| RF-24 | Usuário pode atualizar a quantidade de um item via `PATCH /cart-item/:cartItemId`                                                                | 🟢     |
| RF-25 | Adicionar um produto já existente no carrinho deve incrementar a quantidade (não duplicar linha) via upsert de chave composta `userId_productId` | 🟢     |
| RF-26 | Alterações no carrinho devem refletir na UI de forma otimista, com rollback em caso de falha                                                     | 🟢     |
| RF-27 | Apenas o dono do carrinho pode alterar seus próprios itens (nunca `requiredAdmin` em rota de carrinho de usuário)                                | 🟢     |
| RF-28 | Usuário deve poder remover item do carrinho                                                                                                      | 🟢     |
| RF-29 | Usuário deve poder esvaziar o carrinho por completo                                                                                              | 🟡     |
| RF-30 | O sistema deve recalcular o total do carrinho no backend (nunca confiar no total enviado pelo frontend)                                          | 🟢     |
| RF-31 | Carrinho deve expirar/limpar após finalização bem-sucedida do pedido                                                                             | 🟢     |

### 3.4 Módulo de Pedidos (Orders)

Atualização de estabilidade (30/10/2026, em validação): RF-35/38 e US-07 exigem
seletor limitado às próximas transições, estados terminais somente leitura,
bloqueio de mutations simultâneas na tela e feedback após confirmação da API.
Erro Axios deve gerar mensagem (incluindo 409/422) e revalidar pedidos e caches
administrativos. O card só muda com resposta confirmada; filtros acompanham o
estado confirmado. RF-37: apresentação converte centavos em reais dividindo por
100, sem mudar entrada/persistência. Testes DOM/unitários registrados no
`docs/qa/GUIA_VALIDACAO_FUNCIONALIDADES.md`; persistência/concorrência real e E2E
pendentes por ausência de banco descartável. Não promover selos com base apenas em mocks.

RNF-10/RN-ORDER-06 (30/10/2026): troca de sessão com tela montada deve retirar
imediatamente pedidos anteriores. Preservar o observador de perfil com conteúdo
zerado, cancelar requisições e remover os demais caches privados. Mutations
capturam chave e geração de origem em contexto imutável; callbacks antigos não
aplicam feedback/cache na sessão nova. Regressão DOM e decisão na ADR-0004 revisada.

RF-39 (estabilidade de 30/10/2026): a notificação usa o e-mail do proprietário
consultado pelo servidor, após confirmação da escrita/auditoria. O corpo identifica
o pedido completo e o status; conflitos, transições inválidas e falhas de gravação
não enviam sucesso. Falha de envio é best-effort, não reverte o pedido confirmado
e registra somente código fixo/ID do pedido, sem erro bruto do SDK ou destinatário.
Não há fila, garantia de entrega, retry persistente ou configuração Resend alterada.

| ID    | Requisito                                                                                                                                                                           | Status |
| ----- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ |
| RF-32 | O sistema deve permitir converter um carrinho em um pedido (`Order`)                                                                                                                | 🟢     |
| RF-33 | Cada item do pedido (`OrderItem`) deve gravar uma **cópia (snapshot)** dos dados do produto no momento da compra (nome, preço, imagem, customerName, quantity) — _Snapshot Pattern_ | 🟢     |
| RF-34 | Pedidos devem ter um campo de status: `PENDING`, `PREPARING`, `READY`, `DELIVERED`, `CANCELLED`                                                                                     | 🟢     |
| RF-35 | Administradores devem poder visualizar todos os pedidos e alterar seu status                                                                                                        | 🟢     |
| RF-36 | Usuário deve poder visualizar apenas o histórico de seus próprios pedidos                                                                                                           | 🟢     |
| RF-37 | Preço deve ser tratado como inteiro (centavos) para evitar erros de ponto flutuante                                                                                                 | 🟢     |
| RF-38 | Deve haver validação de transição de status (máquina de estados — ver Seção 8)                                                                                                      | 🟢     |
| RF-39 | Sistema deve notificar o cliente (e-mail/push/websocket) em mudanças de status do pedido                                                                                            | 🟢     |
| RF-40 | Sistema deve suportar cancelamento de pedido pelo cliente, respeitando janela de tempo/status                                                                                       | 🟢     |

> ✅ **Confirmado (Seção 12, pergunta 3):** os cinco status permanecem exatamente `PENDING/PREPARING/READY/DELIVERED/CANCELLED`,
> `ATTEND`/`DELIVER` roles futuras.
> A proposta de mapeamento role↔status está na Seção 6.3 (RN-RBAC-08).

### 3.5 Módulo Administrativo

| ID    | Requisito                                                                                                                           | Status                                                                                                                                                                |
| ----- | ----------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| RF-41 | Rotas administrativas devem ser protegidas por middleware `requiredAdmin`                                                           | 🟢                                                                                                                                                                    |
| RF-42 | Painel administrativo deve permitir CRUD completo de produtos                                                                       | 🟡 Listagem, criação e exclusão presentes; edição pendente, conforme RF-19                                                                                            |
| RF-43 | Painel administrativo deve permitir gestão de pedidos (Kanban de status)                                                            | 🟢                                                                                                                                                                    |
| RF-44 | Dashboard administrativo de pedidos e valores simulados, com filtros e agregações no servidor (contrato abaixo)                     | 🟡 API, UI, filtros, cache privado, suítes e job E2E implementados; aprovação remota e conclusão do fluxo de PR não verificadas nesta revisão (ADR-0006 e seção 14.5) |
| RF-45 | Auditoria persistente de ações administrativas sensíveis, com consulta exclusiva de ADMIN e gravação transacional (contrato abaixo) | 🟢 Implementado e validado localmente; situação da CI/PR no relatório RF-45 e ADR-0007                                                                                |

#### RF-44 — Contrato de analytics administrativo

- Acesso exclusivo ao administrador atual (`User.admin`), verificado no backend por
  `requireAuth` e `requiredAdmin`. Visitante/sessão inválida: 401; usuário comum: 403.
- `GET /admin/analytics/summary?from=YYYY-MM-DD&to=YYYY-MM-DD` recebe datas civis
  válidas entre 2000 e 2100, obrigatórias, com intervalo `[from, to)` de 1 a 366 dias.
  `from` inclui a meia-noite e `to` exclui a meia-noite de `America/Sao_Paulo`.
  O PostgreSQL aplica as regras IANA inclusive nas datas históricas. Dias da série
  são datas civis; não são instantes UTC. A resposta informa timezone e limites.
- Contabilizar pedidos pelo `createdAt` persistido em UTC, com status **atual**,
  sem confundir criação com transição de status. Incluir todos os pedidos históricos,
  inclusive os com `deletedAt`, preservando a apuração; soft delete não altera valores.
- Retornar total, contagens completas de `PENDING`, `PREPARING`, `READY`, `DELIVERED`
  e `CANCELLED`, quantidade não cancelada, soma do `Order.total` não cancelado e ticket
  médio desses pedidos. Cancelados permanecem na contagem e saem somente dos valores.
- Valores da API são inteiros seguros em centavos. Ticket médio usa divisão inteira
  com arredondamento de meio centavo para cima; denominador zero retorna zero.
  Não recalcular snapshots a partir do catálogo ou considerar `Payment.SIMULATED`
  confirmação de recebimento. **Valor de pedidos não significa faturamento recebido.**
- Série diária contém todos os dias, ordenados, com quantidade de pedidos (inclusive
  cancelados) e valor não cancelado; dias vazios e períodos vazios retornam zeros.
- UI em `/admin/analytics`: 7 e 30 dias civis incluindo hoje; personalizado com fim
  exclusivo explícito; cards, evolução diária, distribuição por status, tabela acessível,
  loading, erro com nova tentativa, vazio e layout mobile. Não exibir receita confirmada.
- Agregação somente no servidor, DTO sem PII, sem lista de pedidos e sem escritas.
  Cache HTTP `no-store`; TanStack Query privado por usuário, admin, geração e filtros,
  stale time de 30 segundos, revalidação ao voltar à janela e invalidação nas mutations
  locais de criação/cancelamento/status. Logout/troca/expiração cancelam e removem caches.
- Aceitação exige testes de regras, autorização e banco descartável, oito jornadas
  Playwright reais, CI E2E ativa, lint/build/formatação, revisão e fluxo de PR aprovado.
  ADR-0006 registra decisões e limites; relatório técnico registra evidências reais.

#### Contrato RF-45 — auditoria administrativa

Estabilidade (30/10/2026, em validação): atualizar auditoria deve voltar à primeira
página, descartar cursores antigos, preservar filtros e consultar registros novos
mesmo havendo cache recente. Não inferir ausência de eventos recentes com base em
uma página posterior. A migration `20261029203000_add_admin_audit_log` existe;
sua aplicação no ambiente operacional não foi comprovada nesta execução.
Evidências de consulta/DOM e bloqueio de persistência real estão no Guia de Validação.

- Persistir `PRODUCT_CREATED`, `PRODUCT_DELETED`, `ORDER_STATUS_CHANGED` e
  `ORDER_CANCELLED`; cancelamento administrativo gera apenas o último evento.
  Cancelamento pelo cliente não é ação administrativa. Edição de produto continua
  pendente (RF-19/42), sem evento operacional de edição nesta versão.
- Ator deriva da sessão validada; persistir o ID estável (`actorId`) e o nome do
  administrador (`actorName`) consultado no momento do evento; requestId do servidor,
  data do banco e entidade identificada por ID histórico. Não registrar nome/e-mail
  de clientes nem copiar requisições: produto limita nome/categoria/preço, pedido
  limita status. Registros anteriores sem nome são preenchidos na migration com o
  nome disponível do ator; quando não houver usuário/nome recuperável, usar
  `Administrador não identificado`.
- Alteração de banco e evento usam a mesma transação. Falha de auditoria causa
  rollback. CAS de status preserva 409 e somente o vencedor grava evento. Repetição
  inválida não gera sucesso. Upload externo não participa do rollback PostgreSQL.
- `GET /admin/audit-logs`: autenticação e admin atual, `private, no-store`, filtros
  validados de ação, tipo/ID de entidade, ator e intervalo ISO UTC `[from,to)` de
  até 366 dias. Cursor descendente por data/ID, limite padrão 20 e máximo 100.
  DTO mínimo; nenhuma API pública para criar/alterar/excluir registros.
- UI `/admin/audit-logs` responsiva, com responsável exibido pelo nome `actorName`
  registrado no evento; cada registro também preserva o ID estável (`actorId`), a
  ação, data, entidade e resumo dos campos permitidos; filtros de período UTC/tipo,
  paginação e loading/vazio/erro. Cache privado por usuário/admin/geração/filtros.
  Logout/troca/expiração cancelam e removem dados antigos; 403 oculta dados em cache.
- Histórico sobrevive à exclusão do ator/entidade, sem cascata. Fluxos comuns são
  append-only, sem promessa de imutabilidade contra acesso privilegiado ao banco.
  Retenção operacional de 365 dias; expurgo e política de backups exigem rotina
  operacional separada. Não há expurgo automático nesta implementação.
- Aceite: Vitest, integração em PostgreSQL descartável (incluindo rollback e
  concorrência), Playwright real, quality gate, builds, revisão e CI/PR protegidos.
  Consultar ADR-0007 para limites, observabilidade e serviços externos.

### 3.6 Módulo de Pagamento 🆕

> Módulo novo nesta versão — não existia na v1.0.0. Nasce das respostas à perguntas 2 da Seção 12 original.

| ID    | Requisito                                                                                                                                                       | Status |
| ----- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ |
| RF-46 | O sistema deve simular a etapa de pagamento no fluxo de checkout, sem processar transação financeira real                                                       | 🟢     |
| RF-47 | O sistema deve integrar um gateway de pagamento real (ex.: Stripe) para processar cobranças de verdade                                                          | 🔵     |
| RF-48 | O sistema **nunca** deve armazenar dados sensíveis de cartão (PAN, CVV) no próprio banco — toda tokenização deve ocorrer no gateway (escopo PCI-DSS minimizado) | 🔵     |
| RF-49 | O sistema deve registrar o resultado do pagamento (`PAID`, `FAILED`, `PENDING`) vinculado ao `Order`, independente do gateway usado                             | 🔵     |
| RF-50 | O sistema deve tratar webhooks do gateway de pagamento para confirmar pagamento de forma assíncrona (não apenas resposta síncrona do checkout)                  | 🔵     |

---

## 4. Requisitos Não Funcionais (RNF)

| ID        | Categoria        | Requisito                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Status                                                                                                                                                                                                                                                              |
| --------- | ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| RNF-01    | Segurança        | Senhas devem usar bcrypt com salt rounds ≥ 10                                                                                                                                                                                                                                                                                                                                                                                                                                                     | 🟢                                                                                                                                                                                                                                                                  |
| RNF-02    | Segurança        | Sessão via JWT em cookie `httpOnly`, `secure`, `sameSite` correto por ambiente                                                                                                                                                                                                                                                                                                                                                                                                                    | 🟢                                                                                                                                                                                                                                                                  |
| RNF-03    | Segurança        | Uploads devem ser validados por assinatura binária (magic bytes), não apenas extensão                                                                                                                                                                                                                                                                                                                                                                                                             | 🟢                                                                                                                                                                                                                                                                  |
| RNF-04    | Segurança        | Toda entrada de API deve ser validada via schema (Zod) antes de tocar a camada de serviço                                                                                                                                                                                                                                                                                                                                                                                                         | 🟢                                                                                                                                                                                                                                                                  |
| RNF-05    | Segurança        | Rotas administrativas nunca devem vazar para operações de usuário comum (e vice-versa)                                                                                                                                                                                                                                                                                                                                                                                                            | 🟢                                                                                                                                                                                                                                                                  |
| RNF-06    | Segurança        | Rate limiting em rotas de autenticação                                                                                                                                                                                                                                                                                                                                                                                                                                                            | 🟢                                                                                                                                                                                                                                                                  |
| RNF-07    | Segurança        | CORS já rejeitava Origin hostil antes das rotas. Defesa adicional valida Origin/Referer e Fetch Metadata em requisições mutáveis, mantendo clientes sem contexto de navegador. Cookie de produção usa SameSite=None/Secure; não foi inferida vulnerabilidade apenas pela ausência de token CSRF                                                                                                                                                                                                   | 🟡 Testes locais da política; validação em navegador/deploy pendente                                                                                                                                                                                                |
| RNF-08    | Segurança        | Cabeçalhos de segurança HTTP (Helmet: CSP, HSTS, X-Frame-Options) — **bloqueador para considerar A05 (Seção 11) como 🟢**                                                                                                                                                                                                                                                                                                                                                                         | 🟢 (confirmado em `app.ts`: `app.use(helmet())`, mergeado na `develop` via PR #21, antes da branch de RF-09 — este documento estava desatualizado nesse ponto)                                                                                                      |
| RNF-09    | Performance      | Imagens devem ser servidas em tamanho adequado ao contexto via transformação de URL (CDN)                                                                                                                                                                                                                                                                                                                                                                                                         | 🟢                                                                                                                                                                                                                                                                  |
| RNF-10    | Performance      | Estado de servidor deve ter única fonte de verdade (TanStack Query), evitando cache duplicado                                                                                                                                                                                                                                                                                                                                                                                                     | 🟢                                                                                                                                                                                                                                                                  |
| RNF-11    | Performance      | Consultas frequentes devem ter índices no banco (ex.: `productId`, `userId`, `status`)                                                                                                                                                                                                                                                                                                                                                                                                            | 🟡 `schema.prisma` contém índices/chaves de usuário, produto, pedido e status; `Order.createdAt` não tem índice. Adequação do filtro temporal de analytics depende de volume/seletividade; não se presume cobertura completa                                        |
| RNF-12    | Performance      | Core Web Vitals (LCP, CLS, INP) dentro da faixa "Good" do Lighthouse                                                                                                                                                                                                                                                                                                                                                                                                                              | 🔵                                                                                                                                                                                                                                                                  |
| RNF-13    | Confiabilidade   | Migrations de banco devem ser versionadas (`prisma migrate dev`), nunca `db push` em produção                                                                                                                                                                                                                                                                                                                                                                                                     | 🟢                                                                                                                                                                                                                                                                  |
| RNF-14    | Confiabilidade   | Operações relacionadas usam transação e controle de concorrência: senha/token e checkout/carrinho serializam pelo usuário; status usa comparação do estado esperado                                                                                                                                                                                                                                                                                                                               | 🟡 Implementação confirmada em `userLock.ts`, repositórios de senha/carrinho/pedidos e regressões de integração; validação final conforme seção 14.5                                                                                                                |
| RNF-15    | Manutenibilidade | Separação em camadas: `routes → controllers → services → repositories`                                                                                                                                                                                                                                                                                                                                                                                                                            | 🟢                                                                                                                                                                                                                                                                  |
| RNF-16    | Manutenibilidade | Nenhuma regra de negócio dentro de controller — controller apenas orquestra                                                                                                                                                                                                                                                                                                                                                                                                                       | 🟢                                                                                                                                                                                                                                                                  |
| RNF-17    | Escalabilidade   | Domínio de Pedidos deve ser isolável em serviço próprio no futuro (ver Seção 10)                                                                                                                                                                                                                                                                                                                                                                                                                  | 🔵                                                                                                                                                                                                                                                                  |
| RNF-18    | Usabilidade      | Feedback visual imediato (otimista) em ações do carrinho                                                                                                                                                                                                                                                                                                                                                                                                                                          | 🟢                                                                                                                                                                                                                                                                  |
| RNF-19    | Observabilidade  | Logs estruturados de erros de API (nível mínimo: método, rota, status, tempo)                                                                                                                                                                                                                                                                                                                                                                                                                     | 🔵                                                                                                                                                                                                                                                                  |
| RNF-20    | Testabilidade    | Cobertura de testes automatizados para regras de negócio críticas (carrinho, pedido, autenticação) — ver Seção 14                                                                                                                                                                                                                                                                                                                                                                                 | 🟡 Existem testes unitários, integração/concorrência e E2E de analytics; admin → criar produto → consultar auditoria tem suíte RF-45; a jornada completa de cadastro → carrinho → checkout continua sem suíte E2E correspondente. Cobertura integral não comprovada |
| RNF-21    | Portabilidade    | Nenhuma URL hardcoded — todo endpoint via variável de ambiente                                                                                                                                                                                                                                                                                                                                                                                                                                    | 🟢                                                                                                                                                                                                                                                                  |
| RNF-22    | Multi-tenancy    | Sistema é single-tenant por design — não há isolamento de dados por loja                                                                                                                                                                                                                                                                                                                                                                                                                          | 🟢                                                                                                                                                                                                                                                                  |
| RNF-23 🆕 | Segurança        | **(Reescrita v1.8.1)** Superado pela ADR-0003 revisada: com Firebase Authentication, o app não implementa nem gerencia Authorization Code Flow/PKCE — esse handshake OAuth com o Google fica inteiramente dentro do SDK do Firebase/Google Identity Services. A obrigação equivalente que o projeto de fato controla é RN-AUTH-08/09 (verificação server-side do Firebase ID Token)                                                                                                               | 🟢 (não aplicável no desenho atual; requisito coberto por RN-AUTH-08)                                                                                                                                                                                               |
| RNF-24 🆕 | Segurança        | **(Reescrita v1.8.1)** Sob Firebase Authentication não existe `CLIENT_SECRET` de OAuth manuseado pelo projeto. A credencial sensível equivalente é a **Service Account do Firebase Admin** (`FIREBASE_CLIENT_EMAIL`/`FIREBASE_PRIVATE_KEY`): nunca é exposta ao frontend, existe só como variável de ambiente do backend (Railway) e nunca é commitada — confirmado em `firebaseAdmin.ts` (comentário do próprio arquivo já citava essa revisão, mas o documento não estava atualizado até agora) | 🟢                                                                                                                                                                                                                                                                  |
| RNF-25 🆕 | Segurança        | **(Reescrita v1.8.1)** A mitigação de CSRF na etapa de redirecionamento OAuth (parâmetro `state`) é responsabilidade interna do SDK do Firebase/Google Identity Services, não código do projeto — não há implementação própria a auditar aqui                                                                                                                                                                                                                                                     | 🟢 (delegado ao Firebase; sem ação pendente do lado do projeto)                                                                                                                                                                                                     |
| RNF-26 🆕 | Segurança        | O projeto **não possui controle de acesso em camada de banco (RLS)** — toda autorização é responsabilidade exclusiva da camada de aplicação (Express). Este é um **risco aceito conscientemente** enquanto o projeto for single-tenant sobre PostgreSQL puro via Prisma (não Supabase/Firebase); ver Seção 6.11 para a análise completa e o plano de mitigação compensatório                                                                                                                      | 🟢 (documentado)                                                                                                                                                                                                                                                    |
| RNF-27 🆕 | Segurança        | Envio de e-mails transacionais (ex.: redefinição de senha) deve usar provedor dedicado (ex.: Resend), nunca SMTP com credenciais hardcoded no código-fonte                                                                                                                                                                                                                                                                                                                                        | 🟡 (código correto em `resendEmail.service.ts`, API key só via `process.env`; pendência operacional de domínio não verificado no Resend registrada anteriormente, não é bug de código)                                                                              |

---

## 5. Histórias de Usuário (User Stories)

Formato: `Como <persona>, eu quero <ação>, para que <benefício>` + Critérios de Aceite (Gherkin).

### US-01 — Cadastro de conta 🟢

**Como** visitante, **eu quero** criar uma conta com e-mail e senha, com no mínimo 9 caracteres **para que** eu possa fazer pedidos.

```gherkin
Dado que estou na tela de cadastro
Quando informo nome, e-mail válido e senha com no mínimo 9 caracteres
e confirmo o cadastro. Então, minha conta é criada com a senha armazenada como hash, e sou automaticamente autenticado
```

### US-02 — Login 🟢

**Como** cliente cadastrado, **eu quero** logar com e-mail e senha, **para que** eu acesse minha conta.

```gherkin
Dado que possuo uma conta ativa, quando informo credenciais corretas, então recebo um cookie httpOnly de sessão e sou redirecionado para a área autenticada
Quando informo credenciais incorretas, então recebo uma mensagem genérica de erro (sem indicar se o e-mail existe)
```

> 🔒 Nota de segurança: a mensagem de erro de login **não deve diferenciar** "e-mail não encontrado" de "senha incorreta" — isso evita enumeração de usuários (OWASP A07).

> ✅ **Atualização (28/07/2026):** esta nota de segurança era apenas especificada, mas não estava sendo cumprida — `authService.login` retornava `404` para e-mail inexistente e `401` para senha incorreta, permitindo enumeração. Corrigido junto com a entrega de RF-12/RNF-06: agora ambos os casos retornam `401` com a mensagem genérica "Credenciais inválidas".

### US-03 — Adicionar produto ao carrinho 🟢

**Como** cliente autenticado, **eu quero** adicionar um hambúrguer ao carrinho, **para que** eu possa comprá-lo depois.

```gherkin
Dado que estou autenticado e visualizando um produto disponível.
Quando clico em "Adicionar ao carrinho",
então o item aparece no carrinho com quantidade 1

Quando adiciono o mesmo produto novamente
Então a quantidade do item existente é incrementada, sem duplicar a linha
```

### US-04 — Atualizar quantidade no carrinho 🟢

**Como** cliente, **eu quero** alterar a quantidade de um item no carrinho, **para que** eu possa ajustar meu pedido antes de finalizar.

```gherkin
Dado que tenho um item no carrinho
Quando altero a quantidade para um novo valor válido (> 0)
Então a UI atualiza imediatamente (otimista)
E o backend confirma a alteração via PATCH /cart-item/:cartItemId

Quando a requisição falha
Então a UI reverte para o valor anterior (rollback)
E uma notificação de erro é exibida
```

### US-05 — Finalizar pedido 🟢

**Como** cliente, **eu quero** finalizar meu carrinho como um pedido, **para que** a hamburgueria comece a prepará-lo.

```gherkin
Dado que meu carrinho possui ao menos 1 item
Quando confirmo o pedido
Então um registro Order é criado com status inicial "PENDING"
E cada item do carrinho vira um OrderItem com snapshot do produto (nome, preço, imagem)
E o carrinho é esvaziado
E o total é recalculado no backend, ignorando qualquer total enviado pelo cliente
E a etapa de pagamento é simulada (RF-46), sem cobrança real
```

### US-06 — Administrador cadastra produto 🟢

**Como** administrador, **eu quero** cadastrar um novo produto com imagem, **para que** ele apareça no cardápio.

```gherkin
Dado que estou autenticado como ADMIN
Quando envio nome, descrição, categoria, preço e uma imagem válida
Então o arquivo é validado por magic bytes (não apenas extensão)
E a imagem é enviada via stream para o Cloudinary
E o produto passa a ser listado publicamente

Quando um usuário não-ADMIN tenta a mesma ação
Então a API retorna 403 Forbidden
```

### US-07 — Administrador gerencia status de pedidos 🟢

**Como** administrador, **eu quero** alterar o status de um pedido, **para que** o cliente saiba o andamento.

```gherkin
Dado que existe um pedido com status "PENDING"
Quando altero o status para "PREPARING"
Então a transição é validada contra a máquina de estados permitida
E a alteração é refletida na listagem em tempo real (revalidação de query)
```

### US-08 — Cliente acompanha pedido 🟢

**Como** cliente, **eu quero** ver o status atual do meu pedido, **para que** eu saiba quando retirar/receber.

```gherkin
Dado que fiz um pedido
Quando acesso "Meus Pedidos"
Então vejo apenas pedidos vinculados ao meu userId
E vejo o status atual e o histórico de itens (snapshot no momento da compra)
```

### US-09 — Atendente avança o pedido na cozinha 🔵 _(role futura `ATTEND`)_

Como atendente, quero marcar um pedido como "em preparo" e, depois, "pronto", para que o fluxo da cozinha fique visível para todos.

```gherkin
Dado que estou autenticado com role ATTEND
E existe um pedido com status "PENDING"
Quando marco o pedido como "PREPARING"
Então o status é atualizado e visível ao cliente
E eu NÃO tenho acesso às rotas de gestão de catálogo (criar/editar/excluir produto)
```

### US-10 — Entregador finaliza a entrega 🔵 _(role futura `DELIVER`)_

**Como** entregador, **eu quero** ver os pedidos com status "READY", **para que** eu saiba o que retirar para entrega.

```gherkin
Dado que estou autenticado com role DELIVER
Quando acesso a lista de pedidos
Então vejo apenas pedidos com status "READY" ou "DELIVERED" atribuídos a mim
E posso alterar um pedido de "READY" para "DELIVERED"
E NÃO posso alterar para nenhum outro status
```

### US-11 — Login via Google 🟢 🆕

**Como** visitante, **eu quero** entrar com minha conta Google, **para que** eu não precise criar nem lembrar de mais uma senha.

```gherkin
Dado que estou na tela de login
Quando clico em "Entrar com Google" e autorizo o acesso
Então o backend verifica o id_token retornado pelo Google (assinatura, aud, iss, exp)
E, se for a primeira vez, uma conta é criada com provider=GOOGLE e password nulo
E recebo o mesmo cookie httpOnly de sessão emitido no login local (RF-04/RF-55)
E sou redirecionado para a área autenticada

Dado que já existe uma conta local com o mesmo e-mail
Quando faço login via Google e o Google reporta email_verified=true
Então minha conta local é vinculada à identidade Google, preservando provider LOCAL e senha

Quando o Google reporta email_verified=false para esse e-mail
Então o vínculo automático NÃO ocorre, e o sistema orienta o usuário a confirmar a conta por outro meio
```

---

## 6. Regras de Negócio Detalhadas

### 6.1 Autenticação, Cookies e Tokenização 🟢 / 🔵

| Regra            | Descrição                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| RN-AUTH-01 🟢    | Senha nunca trafega nem é armazenada em texto puro — hash bcrypt (custo ≥ 10) antes de qualquer persistência                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| RN-AUTH-02 🟡    | O código atual emite JWT com `id`/`admin`, `iat`/`exp` e duração de sete dias. O requisito anterior de expiração curta diverge da implementação; duração e revogação após reset dependem de decisão do mantenedor (ADR-0005). Nenhum refresh token foi acrescentado.                                                                                                                                                                                                                                                                                                                          |
| RN-AUTH-03 🟢    | O JWT é entregue exclusivamente via cookie `httpOnly` + `secure` (produção) — nunca em `localStorage`/`sessionStorage`, para mitigar roubo via XSS                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| RN-AUTH-04 🟢    | `sameSite` deve ser `lax` em same-site e `none` (+ `secure: true`) quando frontend e backend estão em domínios diferentes (Vercel × Railway). Login local/Google e limpeza do cookie usam `lax` fora de produção e `none`/`secure` em produção (`auth.controller.ts`, `googleAuth.controller.ts`, `clearAuthCookie.ts`); comportamento no deploy não foi revalidado nesta revisão                                                                                                                                                                                                             |
| RN-AUTH-05 🔵    | Deve existir um **refresh token** de vida longa, também `httpOnly`, para renovar o access token sem exigir novo login — rotação de token a cada uso (evita replay)                                                                                                                                                                                                                                                                                                                                                                                                                            |
| RN-AUTH-06 🟢    | Logout invalida o cookie no cliente; se o refresh token existir, deve haver blacklist/revogação no servidor                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| RN-AUTH-07 🟢    | Toda rota protegida verifica assinatura HS256, expiração e formato da identidade; consulta existência, `deletedAt` e `admin` atual no banco antes de definir `req.user`. O privilégio antigo do JWT não autoriza a operação.                                                                                                                                                                                                                                                                                                                                                                  |
| RN-AUTH-08 🟢 🆕 | **(Reescrita v1.8.1 — mecanismo real difere do proposto na v1.2.0)** Login externo (Google) usa **Firebase Authentication** (`GoogleAuthProvider` + `signInWithPopup`) no frontend; o Firebase já entrega ao client um **Firebase ID Token** pronto (o app nunca manuseia `code`/`CLIENT_SECRET`/PKCE). O backend verifica esse token com o **Firebase Admin SDK** (`verifyFirebaseIdToken`, `back-end/src/config/firebaseAdmin.ts`), que confere assinatura, `aud` (Project ID do Firebase), `iss` e `exp` antes de qualquer criação de sessão — ver ADR-0003 revisada (27/08/2026), Opção D |
| RN-AUTH-09 🟢 🆕 | **(Reescrita v1.8.1)** O Firebase ID Token **nunca** é usado como sessão da aplicação — serve só para comprovar identidade perante o Firebase Admin. A sessão continua sendo o JWT próprio (RN-AUTH-02, `jose`), emitido pelo backend somente após `verifyFirebaseIdToken` resolver com sucesso (`googleAuth.service.ts`, função `signSessionJwt`, reaproveita `toJwtPayloadDTO` — mesmo formato do login local)                                                                                                                                                                              |
| RN-AUTH-10 🟢 🆕 | O campo `User.password` é **opcional** (nullable); contas com `provider=GOOGLE` não possuem senha local e não podem autenticar pelo fluxo de e-mail/senha — confirmado em `schema.prisma` (`password String?`)                                                                                                                                                                                                                                                                                                                                                                                |
| RN-AUTH-11 🟡    | Login Google exige Firebase `sign_in_provider=google.com` e `email_verified=true`. O vínculo nunca substitui outro `firebaseUid`. Contas LOCAL vinculadas mantêm provider/senha locais (RF-53); novas contas Google usam GOOGLE/password=null. O fluxo preserva a capitalização do e-mail validado, conforme o cadastro local; não introduz canonicalização exclusiva do login Google. Implementação confirmada em `verifiedGoogleIdentity.ts` e `googleIdentity.repository.ts`; validação final conforme ADR-0004 e seção 14.5.                                                              |
| RN-AUTH-12 🟢 🆕 | A rota `/auth/google` está sob rate limiting dual camada: `googleAuthBroadLimiter` (por IP, 20/15min, aplicado como middleware da rota) + `googleAuthTargetedStore` (por UID do Google, 5/15min, aplicado dentro do service após decodificar o token). **Nota:** a regra original previa reuso do _mesmo_ limiter das demais rotas de auth (RNF-06); o que foi construído é um limiter **dedicado** para `/auth/google` — cumpre o espírito da regra (rota protegida contra brute-force) mas com uma store própria, não compartilhada                                                         |
| RN-AUTH-13 🟢    | Token de redefinição de senha é opaco, gerado com `crypto.randomBytes(32)` (256 bits de entropia); apenas seu hash SHA-256 é persistido no banco. Implementado em `shared/utils/passwordResetToken.ts`, `passwordReset.service.ts` e `passwordResetToken.repository.ts`; o token cru compõe o link de e-mail e não é persistido                                                                                                                                                                                                                                                               |
| RN-AUTH-14 🟡    | Token expira em 30 minutos e só pode ser consumido uma vez por atualização condicional. Alteração de `User.password` e consumo fazem commit/rollback juntos. Emissão e consumo serializam pela linha do usuário; emitir novo token invalida os anteriores na mesma transação. Código e regressões presentes; validação final conforme seção 14.5.                                                                                                                                                                                                                                             |
| RN-AUTH-15 🟢 🆕 | A resposta de `POST /auth/forgot-password` é **sempre genérica** (200, mesma mensagem), independentemente de o e-mail existir na base — mesma diretriz anti-enumeração já corrigida em US-02/RF-12 (v1.3.0). Confirmado em código (`passwordReset.controller.ts`, `ForgotPassword.tsx`) e coberto por 2 dos 7 testes de integração                                                                                                                                                                                                                                                            |
| RN-AUTH-16 🟡    | Reset grava em `User.password`, campo já corrigido antes desta entrega. A correção atual elimina operações independentes de senha/consumo; falha parcial reverte ambos. Express 5 propaga rejeições assíncronas; o controller também segue o wrapper `asyncHandler`. Validação final conforme seção 14.5.                                                                                                                                                                                                                                                                                     |

### 6.2 Criptografia de Senhas 🟢

| Regra             | Descrição                                                                                                                                                                                                                                                                                                  |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| RN-CRYPT-01 🟢    | Algoritmo: `bcrypt`, fator de custo mínimo 10 (idealmente 12 em produção)                                                                                                                                                                                                                                  |
| RN-CRYPT-02 🟢    | Comparação de senha usa `bcrypt.compare`, nunca comparação manual de hash                                                                                                                                                                                                                                  |
| RN-CRYPT-03 🟢    | Senha nunca é incluída em nenhum payload de resposta da API (ver DTOs, Seção 6.5)                                                                                                                                                                                                                          |
| RN-CRYPT-04 🟢    | Política de senha mínima: 9+ caracteres, ao menos 1 número, ao menos 1 caractere especial e ao menos uma letra maiúscula — validada via Zod tanto no client quanto no server                                                                                                                               |
| RN-CRYPT-05 🟢 🆕 | A política de senha (RN-CRYPT-04) aplica-se somente a contas `provider=LOCAL`; contas `provider=GOOGLE` não possuem senha e são isentas dessa validação — o caminho de criação via Google (`googleAuthService`) nunca grava/valida `password`, então a exigência simplesmente não se aplica a essas contas |

### 6.3 Gerenciamento de Roles (RBAC) 🟢 (atual) + 🔵 (futuro)

| Regra      | Descrição                                                                                                                                                                                                                                                                                                  | Status |
| ---------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ |
| RN-RBAC-01 | Papéis suportados hoje: `USER` (padrão) e `ADMIN`                                                                                                                                                                                                                                                          | 🟢     |
| RN-RBAC-02 | Papel atual é representado por `User.admin` booleano. A autorização usa o valor atual consultado pelo backend, mesmo que o JWT contenha um valor antigo                                                                                                                                                    | 🟢     |
| RN-RBAC-03 | `requiredAdmin` exige `req.user.admin === true`, definido pelo middleware a partir do banco; demais usuários recebem 403                                                                                                                                                                                   | 🟢     |
| RN-RBAC-04 | Middleware de admin **nunca** deve ser aplicado a rotas de recurso pessoal do usuário (ex.: seu próprio carrinho)                                                                                                                                                                                          | 🟢     |
| RN-RBAC-05 | Autorização é sempre validada no backend — checagens de role no frontend são apenas cosméticas (UX), nunca a fonte de verdade de segurança                                                                                                                                                                 | 🟢     |
| RN-RBAC-06 | Hoje `USER` cobre: visualizar produtos, adicionar/remover/editar itens do carrinho, realizar compras. `ADMIN` cobre tudo isso + criar/excluir produtos, acompanhar todos os pedidos e consultar analytics/auditoria. Edição de produto permanece pendente (RF-19/42); analytics segue em validação (RF-44) | 🟡     |
| RN-RBAC-07 | **[Proposto]** Role `ATTEND`: acesso de leitura/escrita apenas ao módulo de Pedidos (transições de status `PENDING→PREPARING→READY`); **sem** acesso a CRUD de produtos nem a dados de outros usuários além do necessário para o pedido                                                                    | 🔵     |
| RN-RBAC-08 | **[Proposto]** Role `DELIVER`: acesso de leitura restrito a pedidos com status `READY`/`DELIVERED`; única transição permitida é `READY → DELIVERED`; sem acesso a `PENDING`/`PREPARING` nem ao catálogo                                                                                                    | 🔵     |
| RN-RBAC-09 | **[Proposto]** Migrar de checagem de role única (`role === 'ADMIN'`) para checagem baseada em array de permissões (ex.: `hasPermission(user, 'orders:transition:preparing')`) quando a 3ª/4ª role for introduzida — evita `if/else` explosivo no middleware                                                | 🔵     |

> ⚠️ **Nota:** implementar `ATTEND`/`DELIVER` com checagem única de string
> (`role === 'ADMIN'`) como hoje vai funcionar até a 2ª role nova — a partir da 3ª role, o código de autorização vira uma árvore de `if` difícil de manter.
> Recomendado RN-RBAC-09 (permissões, não só papéis) quando for implementar a primeira das duas roles novas — é bem mais barato migrar agora do que depois de já ter 4 papéis espalhados em rotas.

### 6.4 Arquitetura MVC Adaptada 🟢

```
Requisição HTTP
      │
      ▼
┌─────────────┐   valida payload de entrada (Zod)
│   Routes    │───────────────────────────────────┐
└─────────────┘                                    │
      │ delega                                     ▼
      ▼                                     ┌──────────────┐
┌─────────────┐   orquestra fluxo,          │  Middlewares  │
│ Controllers │◄─────────────────────────── │ requireAuth   │
└─────────────┘   sem regra de negócio      │ requiredAdmin │
      │ chama                               │ validateBody  │
      ▼                                     └──────────────┘
┌─────────────┐   regra de negócio pura,
│  Services   │   orquestra repositórios,
└─────────────┘   aplica DTOs/serialização
      │ chama
      ▼
┌─────────────┐   única camada que fala
│Repositories │   com o Prisma Client
└─────────────┘
      │
      ▼
┌─────────────┐
│  PostgreSQL │
└─────────────┘
```

| Camada           | Responsabilidade                                               | Não deve fazer                                        |
| ---------------- | -------------------------------------------------------------- | ----------------------------------------------------- |
| **Routes**       | Mapear método+path → controller, aplicar middlewares           | Lógica de negócio                                     |
| **Controllers**  | Ler `req`, chamar service, formatar `res`                      | Acessar Prisma diretamente                            |
| **Services**     | Regras de negócio, transações, orquestração entre repositórios | Conhecer `req`/`res` do Express                       |
| **Repositories** | Única camada com `prisma.<model>`                              | Regra de negócio                                      |
| **DTOs/Mappers** | Formatar saída (esconder campos sensíveis)                     | Validação de entrada (isso é papel do Zod na entrada) |

### 6.5 DTO e Serialização de Dados 🟢 / 🟡 / 🔵

| Regra           | Descrição                                                                                                                                                                                                                                                                                                                                                                                                             |
| --------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| RN-DTO-01 🟢    | Toda resposta de API que envolve `User` deve passar por um mapper que remove `password` (hash) do payload — nunca confiar no Prisma `select` implícito. Implementado via `toUserDTO` (`dtos/user.dto.ts`), aplicado consistentemente em `login`, `register` e `/me`                                                                                                                                                   |
| RN-DTO-02 🟢    | Entrada de dados (`request body`) é validada com **schemas Zod dedicados por rota** (ex.: `createUserSchema`, `createOrderSchema`), nunca reaproveitando o schema do banco                                                                                                                                                                                                                                            |
| RN-DTO-03 🟢    | Saída de dados usa **DTOs/mappers explícitos**, desacoplando o contrato de API do modelo interno. Existem `dtos/user.dto.ts`, `product.dto.ts`, `order.dto.ts`, `cartItem.dto.ts` e `adminAnalytics.dto.ts`; `toProductDTO`/`toOrderDTO` já estão implementados, não são pendências futuras                                                                                                                           |
| RN-DTO-04 🟢    | Preços são serializados como inteiros em centavos no backend e formatados (R$) somente na camada de apresentação (frontend)                                                                                                                                                                                                                                                                                           |
| RN-DTO-05 🟢    | Instantes como `createdAt`/`updatedAt` dos pedidos trafegam em ISO 8601 UTC pela serialização JSON de `Date` em `order.dto.ts`; `CardPedidos.tsx` formata data/hora no frontend. Datas civis de analytics são `YYYY-MM-DD`, não instantes UTC, conforme o contrato RF-44                                                                                                                                              |
| RN-DTO-06 🟢 🆕 | O payload do JWT (dado de **sessão**) deve conter o mínimo necessário para autorização (`id`, `admin`) e nunca dado de **perfil** (`name`, `email`) — o JWT é assinado, não criptografado, então qualquer um com o cookie decodifica o payload em base64 sem precisar da chave secreta. Sessão (`toJwtPayloadDTO`) e perfil (`toUserDTO`) são DTOs deliberadamente separados, nunca reunidos no mesmo objeto de saída |

**Exemplo de contrato:**

```ts
// Schema de validação de ENTRADA (Zod)
const createUserSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(8),
});

// DTO de SAÍDA (nunca inclui password/hash)
type UserResponseDTO = {
  id: string;
  name: string;
  email: string;
  role: "USER" | "ADMIN" | "ATTEND" | "DELIVER"; // ATTEND/DELIVER quando implementadas
  createdAt: string; // ISO 8601
};
```

### 6.6 Persistência de Dados 🟢 / 🔵

| Regra         | Descrição                                                                                                                                                                                                                                                                                                          |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| RN-DATA-01 🟢 | ORM: Prisma sobre PostgreSQL (Neon)                                                                                                                                                                                                                                                                                |
| RN-DATA-02 🟢 | Alterações de schema **sempre** via `prisma migrate dev` (nunca `db push` fora do ambiente local de prototipagem) — garante histórico auditável de migrations                                                                                                                                                      |
| RN-DATA-03 🟢 | Chaves compostas únicas para evitar duplicidade lógica (ex.: `@@unique([userId, productId])` em `CartItem`)                                                                                                                                                                                                        |
| RN-DATA-04 🟢 | Operações que afetam múltiplas tabelas de forma atômica (ex.: finalizar pedido = criar Order + OrderItems + esvaziar Cart) devem usar `prisma.$transaction([...])`                                                                                                                                                 |
| RN-DATA-05 🟡 | Soft delete (`deletedAt: DateTime?`) para entidades com histórico relevante (Product, User) em vez de `DELETE` físico. Há `deletedAt` em User/Order e rejeição de conta desativada em autenticação/locks; Product não tem o campo e sua exclusão continua física. Fluxo completo de soft delete permanece pendente |

### 6.7 Carrinho de Compras 🟢

| Regra         | Descrição                                                                                                                                      |
| ------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| RN-CART-01 🟢 | Cada usuário possui um único carrinho ativo (implícito ou explícito via `Cart` 1:1 com `User`)                                                 |
| RN-CART-02 🟢 | Adicionar produto já presente no carrinho **incrementa** a quantidade via upsert com chave `(userId, productId)` — nunca cria linha duplicada  |
| RN-CART-03 🟢 | Quantidade mínima por item é 1; ao reduzir para 0, o item deve ser removido do carrinho                                                        |
| RN-CART-04 🟢 | Toda mutação de carrinho é otimista na UI, com rollback automático em erro de rede/servidor                                                    |
| RN-CART-05 🟢 | Rotas de carrinho autenticam por `requireAuth`, **nunca** por `requiredAdmin` — o recurso pertence ao próprio usuário                          |
| RN-CART-06 🟢 | O total do carrinho exibido no frontend é apenas informativo — o valor cobrado é sempre recalculado no backend no momento da criação do pedido |

### 6.8 Pedidos (Orders) — Snapshot Pattern 🟢

| Regra          | Descrição                                                                                                                                                                                                                                                                                                                           |
| -------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --- |
| RN-ORDER-01 🟢 | Ao criar um pedido, cada `CartItem` gera um `OrderItem` com **cópia imutável** dos dados do produto (nome, preço unitário, URL de imagem, customerName, quantity) no momento da compra                                                                                                                                              |
| RN-ORDER-02 🟢 | Justificativa do Snapshot Pattern: se o preço ou nome do produto mudar no catálogo depois, o histórico do pedido **não pode ser afetado retroativamente** — nota fiscal/histórico é imutável                                                                                                                                        |
| RN-ORDER-03 🟢 | `Order` referencia `productId` apenas para rastreabilidade (ex.: link "ver produto"), mas os dados exibidos no pedido vêm do snapshot, nunca de um `JOIN` ao vivo com `Product`                                                                                                                                                     |
| RN-ORDER-04 🟢 | Preço é armazenado como inteiro em centavos em todo o fluxo (evita erro de ponto flutuante em somas)                                                                                                                                                                                                                                |
| RN-ORDER-05 🟢 | Status do pedido segue máquina de estados finita (ver Seção 8) — transições inválidas são rejeitadas no service layer                                                                                                                                                                                                               |
| RN-ORDER-06 🟢 | Um usuário só pode visualizar/cancelar os próprios pedidos (`Order.userId === req.user.id`), exceto administradores. ⚠️ **Não é opcional nem posterior ao checkout**: a checagem de posse deve nascer na mesma PR que implementa `GET /orders/:id`, nunca como ajuste "depois" — é a mitigação de IDOR (OWASP A01) para este módulo |
| RN-ORDER-07 🔵 | Quando `ATTEND`/`DELIVER` existirem, a transição de status deve checar não só o papel (role), mas se o papel tem permissão para **aquela transição específica** (ver RN-RBAC-07/08)                                                                                                                                                 |
| RN-ORDER-08    | Ao criar um pedido, o sistema deve armazenar em Order.customerName um snapshot do User.name naquele momento, de modo que alterações futuras no nome do usuário não alterem retroativamente o histórico do pedido.                                                                                                                   | 🟢  |

Contrato monetário de entrada: `POST /auth/products` recebe `price` como inteiro positivo
em centavos (string inteira no multipart), limitado ao `Int` PostgreSQL. O formulário
recebe reais e converte uma única vez, por partes decimais. DTOs, snapshots e analytics
preservam centavos; a apresentação usa `Intl.NumberFormat` com divisão por 100.
A correção RF-45/Fase A remove a multiplicação por 10.000 na entrada e a divisão
por 1.000.000 na apresentação. Dados legados exigem auditoria operacional específica;
não são corrigidos automaticamente. Clientes HTTP devem enviar centavos.

### 6.9 Pagamento (Simulado hoje, Gateway real no futuro) 🆕

| Regra     | Descrição                                                                                                                                                                                 | Status |
| --------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ |
| RN-PAY-01 | Hoje, "pagamento" é um passo simulado do checkout — nenhuma cobrança real ocorre, nenhum dado de cartão é coletado                                                                        | 🟢     |
| RN-PAY-02 | O campo `Order.paymentStatus` (ou entidade `Payment` dedicada) deve existir independentemente do gateway, para já preparar o modelo de dados para a integração futura                     | 🟢     |
| RN-PAY-03 | Quando um gateway real for integrado, o backend **nunca** deve tocar em dados brutos de cartão — apenas em tokens/IDs devolvidos pelo gateway (Stripe Elements, Checkout hospedado, etc.) | 🔵     |
| RN-PAY-04 | Confirmação de pagamento definitiva deve vir de **webhook assíncrono** do gateway, não apenas da resposta imediata do checkout (evita fraude de "response spoofing" no client)            | 🔵     |
| RN-PAY-05 | Ambiente de desenvolvimento/portfólio deve usar exclusivamente o **modo de teste (sandbox)** do gateway escolhido — nunca chaves de produção em `.env` de exemplo ou repositório público  | 🟢     |

### 6.10 Escopo e Multi-tenancy

| Regra        | Descrição                                                                                                                                                                          | Status |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ |
| RN-TENANT-01 | O sistema é **single-tenant**: representa uma única hamburgueria por deploy. Não há coluna `storeId`/`tenantId` em nenhuma tabela, nem isolamento de dados por loja                | 🟢     |
| RN-TENANT-02 | Caso um projeto futuro derivado deste boilerplate precise de multi-tenancy, a estratégia recomendada é **schema-per-tenant** ou coluna `tenantId` + Row-Level Security no Postgres | 🔵     |

### 6.11 Segurança — Defesa em Profundidade e Auditoria "Vibe Coding" 🆕

> Seção adicionada após auditoria de segurança contra as 5 falhas mais comuns em código gerado
> por IA (RLS ausente, autorização no frontend, IDOR, segredos expostos, input sem validação).

| Regra        | Descrição                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Status                                           |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------ |
| RN-SEC-01 🆕 | **Ausência de RLS é risco aceito, não descuido**: o projeto usa PostgreSQL puro via Prisma (não Supabase/Firebase), então não há _Row Level Security_ nem _Security Rules_ equivalentes disponíveis "de graça" na infraestrutura. Toda a autorização depende de RN-RBAC-05 (autorização sempre validada no backend) estar corretamente aplicada em **100% das rotas**, sem segunda camada no banco. Isso é uma decisão de arquitetura válida para o estágio atual do projeto, mas deve ser revista se o projeto migrar para Supabase/Firebase ou virar multi-tenant (RN-TENANT-02) | 🟢 (documentado)                                 |
| RN-SEC-02    | Dados interpolados no HTML de e-mails são escapados no contexto de texto/atributo. Templates não aceitam HTML livre do usuário. Sanitização de HTML arbitrário continua necessária se esse recurso for introduzido                                                                                                                                                                                                                                                                                                                                                                 | 🟢 Escape aplicado e teste unitário acrescentado |
| RN-SEC-03 🆕 | O CI deve rodar um scanner de segredos (Gitleaks ou TruffleHog) contra o histórico completo do repositório antes de qualquer deploy, complementando o `npm audit`/Dependabot já previsto na Seção 14.2 — protege contra o caso de uma chave ter sido commitada e depois removida (permanece no histórico do Git)                                                                                                                                                                                                                                                                   | 🔵                                               |

---

## 7. Modelagem de Dados (ERD)

```mermaid
erDiagram
    USER ||--o{ CART_ITEM : possui
    USER ||--o{ ORDER : realiza
    USER ||--o{ PASSWORD_RESET_TOKEN : solicita
    PRODUCT ||--o{ CART_ITEM : referenciado_por
    PRODUCT ||--o{ PRODUCTS_IMAGE : possui
    PRODUCT ||--o{ ORDER_ITEM : "snapshot origem"
    ORDER ||--|{ ORDER_ITEM : contem
    ORDER ||--o| PAYMENT : possui

    USER {
        string id PK
        string name
        string email UK
        string password "nullable; hash bcrypt da conta local"
        enum provider "LOCAL | GOOGLE (implementado, enum AuthProviders)"
        string googleId "uid do Google; nulo se provider=LOCAL (implementado)"
        string firebaseUid "uid do Firebase, unique; nulo se provider=LOCAL (implementado)"
        boolean emailVerified "implementado"
        enum role "USER | ADMIN | ATTEND(futuro) | DELIVER(futuro)"
        datetime createdAt
    }

    PRODUCT {
        string id PK
        string name
        string description
        string category
        int priceInCents
        boolean isAvailable
        datetime createdAt
    }

    PRODUCTS_IMAGE {
        string id PK
        string productId FK
        string url
        string cloudinaryPublicId
        boolean isPrimary
    }

    CART_ITEM {
        string id PK
        string userId FK
        string productId FK
        int quantity
        datetime updatedAt
    }

    ORDER {
        string id PK
        string userId FK
        enum status "PENDING|PREPARING|READY|DELIVERED|CANCELLED"
        int totalInCents
        datetime createdAt
    }

    ORDER_ITEM {
        string id PK
        string orderId FK
        string productId FK "referencia, nao fonte de verdade"
        string productNameSnapshot
        int unitPriceInCentsSnapshot
        string productImageUrlSnapshot
        int quantity
    }

    PAYMENT {
        string id PK
        string orderId FK
        enum status "SIMULATED|PENDING|PAID|FAILED"
        string gatewayProvider "null hoje; 'stripe'/'mercadopago' no futuro"
        string gatewayReferenceId "null ate integrar gateway real"
        datetime createdAt
    }

    PASSWORD_RESET_TOKEN {
        string id PK
        string userId FK
        string tokenHash UK "sha256 do token opaco; token cru nunca persistido"
        datetime expiresAt "emitido com now() + 30min"
        datetime usedAt "nulo ate o consumo; marca uso unico"
        datetime createdAt
    }
```

> 🔒 Notas do ERD:

🆕 v2.1.0: ORDER, ORDER_ITEM e PAYMENT estão implementados
(🟢) desde a feature RF-32 a 40. Divergência de nomenclatura assumida
conscientemente (não é drift silencioso): o campo total em ORDER
não foi renomeado para totalInCents como este ERD sugeria, para não
introduzir uma migration de rename sem ganho funcional em cima de um
campo que já era Int em centavos desde RF-37. O mesmo vale para
unitPrice/subtotal em ORDER_ITEM. Fonte de verdade dos nomes reais:
back-end/docs/architecture/ERD.md (gerado pelo Prisma).

> - `category` agora é um **atributo direto** de `PRODUCT` (confirmado, Seção 12), não mais uma FK "futura".
> - `PAYMENT` é a entidade nova do Módulo de Pagamento (Seção 3.6/6.9) — hoje só o status `SIMULATED` é usado na prática.
> - `ORDER_ITEM` **não** tem foreign key "viva" para os campos exibidos — são colunas de snapshot, mesmo mantendo `productId` como referência de rastreabilidade.
> - `CART_ITEM` mantém a constraint `@@unique([userId, productId])` (RN-CART-02).
> - 🆕 `USER.provider`/`googleId`/`firebaseUid`/`emailVerified` estão **implementados** (🟢) desde a PR #24 (login via Google, RN-AUTH-08 a 12) — `password` deixa de ser obrigatório.
> - Atualização de 28/10/2026: o campo real é `User.password`, opcional, e o código já o utilizava corretamente antes desta entrega. O ERD acima foi alinhado ao nome real. A vulnerabilidade corrigida nesta tarefa era a falta de atomicidade/controle de concorrência entre a troca da senha e o consumo do token; o changelog antigo permanece como histórico.
> - `PASSWORD_RESET_TOKEN` integra RF-09/56 (🟡 em validação); armazenamento somente do hash está implementado (RN-AUTH-13 🟢). Consumo e alteração de senha agora usam a mesma transação; não persistir token cru.
> - 🆕 `EMAIL_VERIFICATION_TOKEN` (v1.7.0): model e repositório existem no banco desde a branch de RF-09, mas **nenhuma rota/controller os consome** hoje — não é uma entidade "proposta" nem "implementada" no sentido funcional, é scaffolding não conectado a nenhum fluxo. Não incluído no diagrama acima até virar feature real (ou ser removido).

---

## 8. Máquina de Estados — Ciclo de Vida do Pedido 🟢

```mermaid
stateDiagram-v2
    [*] --> PENDING: Cliente finaliza carrinho
    PENDING --> PREPARING: Admin/Attend aceita o pedido
    PENDING --> CANCELLED: Cliente ou Admin cancela
    PREPARING --> READY: Admin/Attend finaliza preparo
    PREPARING --> CANCELLED: Cancelamento excepcional (Admin)
    READY --> DELIVERED: Admin/Deliver marca como entregue/retirado
    CANCELLED --> [*]
    DELIVERED --> [*]
```

**Regra de transição (RN-ORDER-05):** qualquer tentativa de mudar o status fora das setas acima (ex.: `DELIVERED → PENDING`) deve ser rejeitada na camada de **service**, retornando `422 Unprocessable Entity`, mesmo que a requisição HTTP em si seja válida.

**Mapeamento role → transição permitida (proposta, RN-RBAC-07/08):**

| Transição             | `ADMIN` | `ATTEND` (futuro) | `DELIVER` (futuro) |
| --------------------- | ------- | ----------------- | ------------------ |
| `PENDING → PREPARING` | ✅      | ✅                | ❌                 |
| `PREPARING → READY`   | ✅      | ✅                | ❌                 |
| `READY → DELIVERED`   | ✅      | ❌                | ✅                 |
| `* → CANCELLED`       | ✅      | ❌                | ❌                 |

---

## 9. Fluxos Sequenciais (Diagramas de Sequência)

### 9.1 Fluxo de Login

```mermaid
sequenceDiagram
    actor C as Cliente
    participant F as Frontend (React)
    participant A as API (Express)
    participant DB as PostgreSQL

    C->>F: Preenche e-mail + senha
    F->>A: POST /auth/login
    A->>DB: findUnique({ email })
    DB-->>A: User (com passwordHash)
    A->>A: bcrypt.compare(senha, passwordHash)
    alt senha válida
        A->>A: Gera JWT (jose) com { sub, role }
        A-->>F: 200 OK + Set-Cookie httpOnly (JWT)
        F->>F: TanStack Query: isola caches e atualiza usuário autenticado
        F-->>C: Redireciona para área logada
    else senha inválida
        A-->>F: 401 Unauthorized (mensagem genérica)
        F-->>C: Exibe erro (Sonner toast)
    end
```

### 9.2 Fluxo de Finalização de Pedido (Checkout)

```mermaid
sequenceDiagram
    actor C as Cliente
    participant F as Frontend
    participant A as API
    participant S as OrderService
    participant P as PaymentService (simulado)
    participant DB as PostgreSQL

    C->>F: Clica em "Finalizar Pedido"
    F->>A: POST /orders (requireAuth)
    A->>S: createOrder(userId)
    S->>DB: findMany CartItem WHERE userId (com Product)
    DB-->>S: Itens do carrinho + dados atuais do produto
    S->>S: Recalcula total no backend (ignora total do client)
    S->>P: simulatePayment(total)
    P-->>S: status "SIMULATED" (sempre sucesso hoje)
    S->>DB: transacao atomica: create Order + createMany OrderItem (snapshot) + create Payment + deleteMany CartItem
    DB-->>S: Order criado
    S-->>A: OrderResponseDTO
    A-->>F: 201 Created
    F->>F: Invalida query do carrinho (TanStack Query)
    F-->>C: Exibe confirmação do pedido
```

### 9.3 Fluxo de Login via Google 🟢 (reescrito v1.8.1 — mecanismo real é Firebase, não OAuth 2.0 direto)

```mermaid
sequenceDiagram
    actor C as Cliente
    participant F as Frontend (React)
    participant FB as Firebase Authentication (SDK client + Google)
    participant A as API (Express)
    participant FA as Firebase Admin SDK (backend)
    participant DB as PostgreSQL

    C->>F: Clica em "Entrar com Google"
    F->>FB: signInWithPopup(GoogleAuthProvider)
    FB-->>F: UserCredential (Firebase cuida do handshake OAuth com o Google internamente)
    F->>F: result.user.getIdToken() -> Firebase ID Token
    F->>A: POST /auth/google { idToken }
    A->>FA: verifyFirebaseIdToken(idToken) — checkRevoked=true
    FA-->>A: claims decodificadas (uid, email, email_verified, name)
    Note over A,FA: assinatura, aud (Project ID), iss e exp são validados aqui dentro (RN-AUTH-08/09)
    A->>DB: findByFirebaseUid(uid)
    alt já vinculado a esse Firebase UID
        DB-->>A: User existente
    else não vinculado ainda
        A->>DB: upsert User by email (atômico, evita corrida)
        alt e-mail não existia
            DB-->>A: cria User (provider=GOOGLE, password=null, firebaseUid, emailVerified)
        else e-mail já existia como conta LOCAL
            alt email_verified=true no token
                DB-->>A: vincula firebaseUid automaticamente (RN-AUTH-11)
            else email_verified=false
                A-->>F: 409 — rejeita vínculo automático (RN-AUTH-11)
            end
        end
    end
    A->>A: Gera JWT próprio (jose) com toJwtPayloadDTO — mesmo formato do login local (RF-55)
    A-->>F: 200 OK + Set-Cookie httpOnly (mesmo mecanismo do RF-04/RN-DTO-06)
    F->>FB: signOut() — encerra a sessão local do Firebase (sessão real é o cookie do backend)
    F->>F: React Query: seta usuário autenticado no cache de "me"
    F-->>C: Redireciona para área logada
```

> 🔒 Nota: a partir do passo "Gera JWT próprio", o fluxo é **idêntico** ao login local (Seção 9.1) — é por isso que nenhum middleware (`requireAuth`/`requiredAdmin`) precisa mudar. O Google nunca troca informações diretamente com o backend do projeto — o Firebase é o intermediário completo do handshake OAuth (ver ADR-0003 revisada, Opção D).

---

## 10. MVP e Roadmap Evolutivo

### 10.1 Definição de MVP (o mínimo para o boilerplate ser reutilizável)

| Módulo    | Escopo mínimo do MVP                                                                                                        |
| --------- | --------------------------------------------------------------------------------------------------------------------------- |
| Auth      | Cadastro, login, logout, JWT em cookie httpOnly, RBAC (USER/ADMIN)                                                          |
| Catálogo  | CRUD de produto (admin), categorias, listagem pública, upload de imagem seguro                                              |
| Carrinho  | Adicionar/atualizar/remover item, upsert por chave composta                                                                 |
| Pedido    | Criar pedido a partir do carrinho com snapshot, listar por usuário, admin altera status                                     |
| Pagamento | Simulação de checkout (sem gateway real obrigatório para o MVP)                                                             |
| Infra     | CI/CD funcional (Vercel + Railway + Neon), migrations versionadas; atualmente há CI configurada, sem job ativo de CD/deploy |

> 🟡 **MVP parcialmente entregue:** o fluxo de pedidos e a máquina de estados existem,
> mas não se deve declarar todo o MVP concluído enquanto houver edição de catálogo
> pendente (RF-19/42), validações em aberto e CD não comprovado. Consulte a seção 14.5.

### 10.2 Roadmap Pós-MVP

| Fase                        | Entregas                                                                                                                                                | Prioridade sugerida      |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ |
| **Fase 2 — Fechar o MVP**   | 🟢 Criação de pedidos e máquina de estados implementadas; 🟡 edição de catálogo, validação integral e conclusão operacional pendentes                   | Alta                     |
| **Fase 3 — Robustez**       | 🟢 Rate limiting, Helmet e guarda de banco implementados; 🟡 ampliação/validação de testes; 🔵 refresh token, rotação e revogação após reset (ADR-0005) | Alta                     |
| **Fase 4 — Experiência**    | 🟢 Notificações de status, histórico e login Google; 🟡 validação final de recuperação de senha (RF-09/56/57)                                           | Média                    |
| **Fase 5 — Operação**       | 🟡 Dashboard RF-44 implementado em validação e soft delete parcial; 🟢 auditoria RF-45 com validação local; 🔵 roles `ATTEND`/`DELIVER`                 | Média                    |
| **Fase 6 — Pagamento real** | Integração Stripe/Mercado Pago em modo live, webhooks                                                                                                   | Média                    |
| **Fase 7 — Escala**         | Extração do domínio de Pedidos para microsserviço dedicado (ver 10.3)                                                                                   | Baixa (só se necessário) |

### 10.3 Visão de Microsserviço de Pedidos (futuro) 🔵

Se o volume justificar, o módulo de Pedidos pode ser extraído do monólito:

```mermaid
graph LR
    subgraph "Monólito atual"
        FE[Frontend React] --> API[API Node/Express]
        API --> AuthDB[(Users/Auth)]
        API --> CatalogDB[(Products)]
        API --> CartDB[(Cart)]
    end

    subgraph "Evolução futura"
        FE2[Frontend React] --> Gateway[API Gateway]
        Gateway --> AuthSvc[Auth Service]
        Gateway --> CatalogSvc[Catalog Service]
        Gateway --> OrderSvc[Order Service]
        OrderSvc -->|evento: OrderCreated| Queue[[Message Broker]]
        Queue --> NotifSvc[Notification Service]
        Queue --> KitchenSvc[Kitchen/Fulfillment Service]
        OrderSvc --> OrderDB[(Orders DB)]
    end
```

---

## 11. Segurança — Checklist OWASP Aplicado ao Projeto

| Risco OWASP Top 10                  | Mitigação no projeto                                                                                                                                                                                                      | Status |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ |
| ---                                 | ---                                                                                                                                                                                                                       | ---    |
| A01 — Broken Access Control         | `RN-ORDER-06`: checagem de posse em `GET/PATCH/POST /orders/:id*`, retorna 404 (não 403) para não confirmar existência do recurso a quem não é dono (recursos de terceiros)                                               | 🟢     |
| A02 — Cryptographic Failures        | bcrypt para senha; JWT assinado; cookies httpOnly/secure                                                                                                                                                                  | 🟢     |
| A03 — Injection                     | Prisma (queries parametrizadas) + Zod na entrada                                                                                                                                                                          | 🟢     |
| A04 — Insecure Design               | Snapshot Pattern em pedidos; total recalculado no backend                                                                                                                                                                 | 🟢     |
| A05 — Security Misconfiguration     | Variáveis de ambiente sem hardcode (🟢); Helmet aplicado globalmente em `app.ts` (RNF-08, 🟢 confirmado em código na v1.7.0, PR #21)                                                                                      | 🟢     |
| A07 — Identification/Auth Failures  | Mensagens de erro genéricas no login (🟢); rate limiting em rotas de autenticação (🟢, RNF-06) e em `/auth/google` (🟢, RN-AUTH-12); verificação server-side do Firebase ID Token no login via Google (🟢, RN-AUTH-08/09) | 🟢     |
| A08 — Software and Data Integrity   | Magic bytes na validação de upload                                                                                                                                                                                        | 🟢     |
| A09 — Logging & Monitoring Failures | Logs estruturados de erro de API                                                                                                                                                                                          | 🔵     |
| A10 — SSRF                          | N/A no escopo atual (sem fetch de URLs arbitrárias do usuário)                                                                                                                                                            | —      |

---

## 12. Registro de Decisões Confirmadas (histórico)

> Esta seção substitui a antiga "Pontos em Aberto" da v1.0.0 — todas as perguntas foram respondidas pelo mantenedor em 20/07/2026 e já incorporadas nas seções correspondentes.
> Mantida aqui como **registro histórico de decisão**, no espírito de um ADR resumido.

| #   | Pergunta original                | Decisão                                                                                                  | Onde foi aplicada |
| --- | -------------------------------- | -------------------------------------------------------------------------------------------------------- | ----------------- |
| 1   | Roles além de USER/ADMIN?        | Hoje só USER/ADMIN. `ATTEND` e `DELIVER` no roadmap, com permissões propostas                            | Seção 2, 6.3, 8   |
| 2   | Gateway de pagamento pago?       | Mantido simulado por ora; Stripe test mode é gratuito e é a recomendação para quando integrar de verdade | Seção 3.6, 6.9    |
| 3   | Nomes reais do status do pedido? | Confirmado `PENDING/PREPARING/READY/DELIVERED/CANCELLED`, mantidos mesmo com roles futuras               | Seção 3.4, 7, 8   |
| 4   | Multi-tenant?                    | Não — loja única                                                                                         | Seção 1.2, 6.10   |
| 5   | Suíte de testes existente?       | Nenhuma ainda — estratégia de 3 tipos principais definida                                                | Seção 14          |
| 6   | Categoria de produto já existe?  | Sim, atributo direto na tabela `Product` (não é tabela separada)                                         | Seção 3.2, 7      |

---

## 13. Glossário

| Termo                                  | Definição                                                                                                                                                                |
| -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Snapshot Pattern**                   | Padrão onde uma entidade histórica (ex.: item de pedido) guarda uma cópia imutável dos dados de origem no momento do evento, em vez de referenciar dados que podem mudar |
| **DTO (Data Transfer Object)**         | Objeto que define exatamente o formato de dados trafegado entre camadas/API, desacoplado do modelo de banco                                                              |
| **RBAC (Role-Based Access Control)**   | Controle de acesso baseado em papéis (roles) atribuídos ao usuário                                                                                                       |
| **Upsert**                             | Operação que atualiza um registro se ele existe, ou cria se não existe (`INSERT ... ON CONFLICT`)                                                                        |
| **Otimista (UI otimista)**             | Técnica de UX onde a interface assume o sucesso da operação antes da confirmação do servidor, revertendo (rollback) em caso de erro                                      |
| **Magic Bytes**                        | Assinatura binária nos primeiros bytes de um arquivo que identifica seu tipo real, usada para validar uploads além do MIME type declarado                                |
| **httpOnly Cookie**                    | Cookie inacessível via JavaScript no navegador, mitigando roubo de token via XSS                                                                                         |
| **Sandbox / Test Mode**                | Ambiente de um serviço externo (ex.: gateway de pagamento) que simula o comportamento real sem mover dinheiro/dados reais, usado para desenvolvimento e testes           |
| **Webhook**                            | Chamada HTTP assíncrona feita por um serviço externo (ex.: gateway de pagamento) para notificar o sistema sobre um evento (ex.: pagamento confirmado)                    |
| **OAuth 2.0**                          | Protocolo padrão de autorização delegada; usado para permitir que o Google confirme a identidade do usuário sem que o sistema veja a senha da conta Google               |
| **OpenID Connect (OIDC)**              | Camada de identidade construída sobre o OAuth 2.0; é o que permite obter o `id_token` com dados verificados do usuário (e-mail, nome, `sub`)                             |
| **PKCE (Proof Key for Code Exchange)** | Extensão de segurança do OAuth 2.0 que impede interceptação do código de autorização durante a troca por token                                                           |

---

## 14. Estratégia de Testes 🆕

> Atualização de 29/10/2026: existem sete arquivos unitários e seis suítes de integração
> em `back-end/src/tests/`, incluindo segurança/concorrência e analytics. O frontend tem
> testes do serviço Google, sessão/cache e dashboard, além de nove cenários Playwright
> em `front-end/e2e/analytics.spec.ts`. A CI já possui job `e2e` ativo. Isso não comprova
> cobertura de todas as jornadas de negócio nem execução aprovada nesta revisão.
> Integração/E2E continuam exigindo banco descartável atestado antes da conexão;
> mocks não comprovam concorrência no PostgreSQL. Consulte a seção 14.5.

Correção E2E de RF-45: cenários/retries usam origens sintéticas distintas no
proxy local, além de contas separadas, sem alterar RF-12/RNF-06. O helper comprova
HTTP 200 e cookie httpOnly antes de validar a navegação. A regressão de autenticação
mantém os limites reais de 20 tentativas por origem e 5 por e-mail/origem. A suíte
completa contém 26 cenários; evidências e CI em `docs/reports/RF-45-admin-audit.md`.

### 14.1 Os 3 tipos essenciais (Pirâmide de Testes)

```
        ▲
       ╱ ╲        E2E (poucos, caros, lentos)
      ╱   ╲       → fluxos críticos completos, via navegador real
     ╱─────╲
    ╱       ╲     Integração / API (intermediário)
   ╱         ╲    → testa rotas reais contra banco de teste
  ╱───────────╲
 ╱             ╲  Unitários (muitos, baratos, rápidos)
╱───────────────╲ → regra de negócio isolada, sem I/O
```

| Tipo                 | Ferramenta recomendada                                                                    | O que testar aqui                                                                                                                                                        | Prioridade                                            |
| -------------------- | ----------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------- |
| **Unitários**        | Vitest                                                                                    | Regras de negócio puras e isoláveis: cálculo de total do carrinho (RN-CART-06), lógica de máquina de estados (RN-ORDER-05), validações de Zod, funções de mapeamento DTO | 🔴 Alta — comece aqui                                 |
| **Integração / API** | Vitest + Supertest (+ banco de teste via Docker/Testcontainers ou schema isolado na Neon) | Rotas reais ponta a ponta no backend: `POST /auth/login`, `POST /cart-item`, `POST /orders` — valida middlewares, status HTTP, formato de resposta (DTOs)                | 🔴 Alta                                               |
| **E2E**              | Playwright                                                                                | Jornadas completas do usuário no navegador: cadastro→login→adicionar ao carrinho→finalizar pedido; e login admin→criar produto→ver na listagem pública                   | 🟡 Média — depois que unit/integração cobrirem o core |

### 14.2 Complementos opcionais (não são os 3 principais, mas vale considerar depois)

| Tipo extra                            | Quando vale a pena                                                                                                                              |
| ------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| **Mutation Testing (Stryker)**        | Depois que já existir boa cobertura — mede se os testes _realmente_ pegam bugs, não só se "passam"                                              |
| **Testes de segurança automatizados** | Scanner de dependências vulneráveis (`npm audit`/Dependabot) no CI — barato de configurar, alto retorno                                         |
| **Scanner de segredos (RN-SEC-03)**   | Gitleaks/TruffleHog contra o histórico completo do Git antes do deploy — pega chaves commitadas e depois removidas, que `npm audit` não detecta |
| **Testes de contrato de API**         | Se o frontend e backend forem mantidos por pessoas/times diferentes no futuro — garante que a API não quebra o contrato esperado pelo client    |

### 14.3 Onde priorizar primeiro (dado o estado atual do projeto)

1. **RN-ORDER-05 (máquina de estados)** — unitário, é lógica pura e crítica, fácil de testar e de quebrar sem perceber
2. **RN-CART-02 (upsert sem duplicar linha)** e **RN-CART-06 (recalcular total no backend)** — integração, porque envolve banco
3. **Fluxo de login (RN-AUTH)** — integração, porque envolve cookie/JWT
4. **Checkout completo (US-05)** — E2E, é o fluxo de maior valor de negócio do sistema

### 14.4 Definition of Done (DoD) proposta

Uma feature só é considerada "pronta" quando:

- [ ] Regra de negócio correspondente no `REGRAS_DE_NEGOCIO.md` está com status 🟢
- [ ] Teste unitário cobre a regra de negócio isolada (quando aplicável)
- [ ] Teste de integração cobre a rota de API correspondente
- [ ] Lint e build passam sem warning novo
- [ ] Code review (Seção 15) não apontou divergência com este documento

### 14.5 Estado atual das automações e limites da validação — 29/10/2026

- 🟢 **Diretrizes compartilhadas:** `AGENTS.md` existe na raiz e orienta implementação,
  revisão, escopo, segredos e conclusão; não executa validações automaticamente.
- 🟢 **Automação de qualidade implementada:** `.githooks/pre-commit` chama
  `scripts/quality-gate.mjs --scope all`; o script executa lint e `format:check`,
  confere arquivos compartilhados e sintaxe do hook. A ativação local depende do mantenedor
  e não foi consultada nesta revisão, que não executa comandos Git. Consulte
  `docs/development/automation.md`; na raiz, `bun run check:tooling` verifica compatibilidade
  de dependências da CLI, sem substituir lint, testes ou build dos pacotes.
- 🟢 **Guarda de banco implementada:** `src/db.ts` exige `TEST_DATABASE_URL` e autorização
  temporária vinculada ao hash da conexão antes de criar adapter/cliente em testes.
  `src/shared/utils/testDatabaseSafety.ts` valida destino e expiração. Nome de banco e
  `NODE_ENV=test` isoladamente não autorizam limpezas. Arquivos sob `src/` neste item
  são relativos a `back-end/`; não emitir autorização para banco persistente.
- 🟢 **CI configurada:** `.github/workflows/ci.yml` tem jobs backend/frontend e E2E,
  PostgreSQL descartável, autorização temporária, lint, Prettier, testes e build.
  E2E usa Playwright/Chromium e fixtures próprias. Não há job ativo de CD/deploy;
  configuração do workflow não comprova aprovação dos checks remotos.
- 🟡 **Validação final:** o relatório `docs/reports/RF-44-admin-analytics.md` registra
  103 testes backend, 15 frontend e nove cenários Playwright aprovados localmente,
  além de builds e medições sintéticas. São resultados daquela execução, não verificações
  repetidas nesta revisão documental; não se inferem CI aprovada, merge ou deploy.
  RF-44 permanece amarelo até cumprir seus critérios de aceitação. As correções de
  concorrência e vínculo de identidade mantêm validação final em aberto, com referência
  às suítes atuais e à ADR-0004, em vez de afirmar ausência de execução de integração.
- 🟢 **RF-45 implementado:** auditoria transacional de produtos/pedidos, API e UI
  protegidas, cursor, minimização de dados e isolamento de sessão. Vitest e
  Playwright locais aprovados; evidências, falhas corrigidas, CI e limites no
  relatório `docs/reports/RF-45-admin-audit.md`. Isso não comprova deploy.
- 🔵 **Ainda proposto:** refresh tokens, revogação de sessões após reset (ADR-0005),
  roles adicionais, scanner de segredos no histórico e gateway
  real não foram encontrados implementados. Atualização de dependências ou busca textual
  de segredos não equivalem a scanner contínuo no CI. Lighthouse/CWV também não foi comprovado.

Verificações desta tarefa documental: caminhos e inventário de suítes conferidos;
Markdown analisado pelo parser local do Prettier, sem reformatação global. O quality
gate aprovou lint/formatação dos dois pacotes e formatação dos arquivos compartilhados.
Sua etapa `sh -n` falhou ao iniciar no sandbox (3221225794); repetida isoladamente fora
dele, aprovou com código zero. Não foram executados comandos Git, testes da aplicação,
builds, integrações, E2E, migrations ou serviços externos nesta revisão documental.

---

## 15. Governança e Gatilhos de Revisão de Código 🆕

> Seção a pedido do mantenedor: sempre que a skill de **code-review** foi usada neste projeto, este documento deve ser consultado como parte da revisão — não apenas boas práticas técnicas genéricas, mas aderência à regra de negócio.

### 15.1 Gatilho de inspeção

**Sempre que uma revisão de código (`code-review`) for solicitada para este projeto, a revisão deve, além dos critérios técnicos padrão da skill:**

1. Ler `REGRAS_DE_NEGOCIO.md` (este arquivo) antes de opinar sobre o PR/diff
2. Identificar quais RF/RN/RNF o trecho revisado toca (ex.: um PATCH em rota de carrinho → RN-CART-02, RN-CART-05, RN-CART-06)
3. Verificar se a implementação é **fiel** à regra descrita (não só "está limpo", mas "está certo com o que decidimos")
4. Sinalizar explicitamente se o código:
   - implementa um comportamento **não documentado** aqui (pode ser regra nova não registrada, ou desvio indevido)
   - contradiz uma regra já marcada como 🟢 (implementada) — isso é regressão, prioridade alta
   - fecha um item que hoje está 🟡/🔵 — sinalizar para atualizar o selo neste `.md`
5. Verificar aderência ao checklist de PR (Seção 15.2)

### 15.2 Checklist de Pull Request (para uso manual ou pela IA de review)

```markdown
## Checklist do PR — Casa do Hambúrguer

- [ ] Referência ao(s) RF/RN/RNF impactado(s) na descrição do PR (ex.: RF-30, RN-CART-06)
- [ ] REGRAS_DE_NEGOCIO.md foi atualizado (selo trocado 🟡/🔵 → 🟢, ou nova regra registrada)
- [ ] Se mudou uma decisão arquitetural relevante, foi criado um ADR em /docs/architecture/adr/
- [ ] Testes (unit e/ou integração — ver Seção 14) cobrindo a regra de negócio adicionados/atualizados
- [ ] Nenhuma regra 🟢 existente foi quebrada (checar Seção 6 correspondente)
```

### 15.3 Onde este documento deve viver no repositório

Recomendação: manter em `docs/architecture/REGRAS_DE_NEGOCIO.md`, versionado junto ao código, nunca em uma ferramenta externa separada — é a única forma do code review (humano ou IA) conseguir de fato cruzá-lo contra cada PR.

---

\*Documento vivo — deve ser atualizado a cada nova regra de negócio implementada. Trate-o como parte do código: revisão em Pull Request sempre que uma regra listada aqui mudar de comportamento.
