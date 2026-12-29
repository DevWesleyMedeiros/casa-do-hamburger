# 🍔 Casa do Hamburguer

O sistema inclui gestão de pedidos, métricas operacionais administrativas (RF-44)
e auditoria persistente de ações administrativas (RF-45). O painel de métricas está
implementado e permanece em validação conforme os requisitos; os relatórios registram
evidências e limites de cada entrega.

- [RF-44 — Analytics administrativo](docs/reports/RF-44-admin-analytics.md)
- [RF-45 — Auditoria administrativa](docs/reports/RF-45-admin-audit.md)
- [Guia de validação](docs/qa/GUIA_VALIDACAO_FUNCIONALIDADES.md)
- [Relatório de estabilidade e isolamento de sessão](docs/reports/order-stability-customer-dashboard.md)

> Projeto fullstack de e-commerce para hamburgueria com autenticação multi-provedor, catálogo dinâmico, carrinho de compras, gestão de pedidos, sistema de recuperação de senha e upload de imagens escalável. Aplicação construída com arquitetura de camadas, validação em múltiplas camadas, segurança OWASP e testes automatizados.

---

## 📌 Sobre o projeto

O Casa do Hamburguer é uma aplicação fullstack moderna que simula um ecossistema completo de hamburgueria online. Desenvolvida com foco em boas práticas de mercado, cobre desde a interface do usuário até a persistência de dados, implementando fluxos reais de e-commerce com segurança, performance e escalabilidade.

### 🤖 Mentor de IA para estudos

A Casa do Hambúrguer inclui um mentor de estudos em `mentor/`, criado para ajudar
a explorar a arquitetura, entender decisões técnicas e usar o projeto como referência
para outros sistemas. O mentor usa o modelo de IA do ambiente em que é aberto,
sem servidor ou chave de API próprios.

#### O que o mentor oferece

- Explicações de código e fundamentos de React, TypeScript, Express, Prisma e PostgreSQL, com exemplos do projeto.
- Leitura de requisitos e ADRs, comparação entre documentação, código e testes e consulta ao glossário.
- Diagramas Mermaid de fluxos, estados e relações do banco de dados.
- Trilhas de estudo, quizzes e simulações de entrevista com uma pergunta por vez.
- Planejamento de funcionalidades e comparação de padrões para outros projetos, inclusive com Next.js.
- Orientação sobre revisão e pesquisa pontual na web, conforme os limites do ambiente e do repositório.

#### Como usar

Abra a raiz do repositório no seu assistente de IA e envie:

```text
Leia mentor/MENTOR.md e siga as instruções. Mentor, me apresente o projeto.
```

Essa forma explícita funciona em ambientes que conseguem ler os arquivos do projeto.
Para carregamento por arquivos de instruções, Codex, Antigravity e OpenCode podem
usar `AGENTS.md`. No VS Code com Copilot Chat, o suporte a esse arquivo precisa estar
ativo. No Claude Code, `CLAUDE.md` importa `AGENTS.md`.

Se precisar configurar esses arquivos, execute na raiz, com Node.js disponível:

```bash
node mentor/instaler.mjs
```

O instalador acrescenta blocos marcados a `AGENTS.md` e, quando necessário, a
`CLAUDE.md`. Revise esses arquivos antes de usar. Para remover os blocos, execute
`node mentor/instaler.mjs --remover`. A pasta `mentor/` pode ser removida depois
se você não quiser mais usar o recurso.

#### Exemplos de prompts

```text
Mentor, por onde começo a estudar o projeto? Já sei o básico de React?.
Mentor, explique o fluxo do checkout da tela ao banco com um diagrama.
Mentor, interprete o RF-40 e mostre as evidências no código e nos testes.
Mentor, faça um quiz sobre transações usando exemplos deste projeto.
Mentor, quero criar um sistema para uma padaria. O que posso reaproveitar daqui?
Mentor, compare o catálogo atual com uma possível versão em Next.js, sem alterar arquivos.
```

#### Como funciona

`mentor/MENTOR.md` define as instruções e direciona cada pedido para uma rotina em
`mentor/skills/`. A persona em `mentor/persona.md` orienta as explicações pelo método
Feynman, com analogias e exemplos. A base `mentor/knowledge/` reúne mapas, fluxos,
glossário e trilha de estudos. Ela é um retrato de um momento do projeto e pode
ficar desatualizada. O mentor deve conferir os arquivos relevantes e indicar as
evidências com caminhos e linhas. Requisitos e ADRs descrevem a intenção, enquanto
o código e os testes ajudam a verificar o comportamento existente.

Para revisar a base após mudanças, peça ao mentor que compare
`mentor/knowledge/` com o código atual e proponha atualizações. Mais exemplos estão
em [prompts do mentor](mentor/docs/prompts.md).

### Status atual — **Versão 2.0**

✅ **Autenticação e autorização** completa com múltiplos provedores
✅ **Login social** com Google + Firebase integration
✅ Avatares de perfil para contas locais e Google, com upload de foto própria
✅ **Recuperação de senha local** por token de uso único com expiração de 30 minutos e e-mail via Resend
🔵 **Verificação de email:** entidade/repositório existentes; fluxo de usuário ainda não conectado
✅ **Rate limiting** e proteção contra força bruta
✅ Upload de imagens com validação de magic bytes e Cloudinary
✅ Carrinho atrelado ao usuário (persistido no banco)
✅ Módulo de pedidos concluído com máquina de estados, controle administrativo e notificação por email
✅ Checkout integrado ao carrinho e cards de pedidos com dados do cliente e dos produtos
✅ Preços e totais persistidos em inteiros de centavos; o backend recalcula o pedido com dados confiáveis do catálogo/carrinho
🟡 **Métricas administrativas** com filtros por período e agregações de pedidos; implementação em validação
✅ **Auditoria administrativa** com histórico persistente e consulta protegida
✅ SEO básico com metadados por página, sitemap e dados estruturados
✅ Backend com camadas bem definidas (Controller → Service → Repository)
✅ Testes de integração implementados com Vitest + Supertest
✅ TypeScript em todo o projeto com type-safety
✅ CI-ready com linting, testes e build automatizáveis

---

## ✨ Funcionalidades implementadas

### 🔐 Autenticação e autorização

- ✅ Cadastro local com validação de força de senha
- ✅ Login Google pelo Firebase Authentication; o backend verifica o ID token com Firebase Admin e só vincula contas com e-mail verificado
- ✅ Autenticação JWT com cookie httpOnly, secure e SameSite
- ✅ Middleware de autenticação e role-based access (admin)
- ✅ A API consulta conta ativa e privilégio atual no banco; um papel antigo dentro do JWT não concede acesso administrativo
- ✅ Rate limiting em rotas sensíveis (login, cadastro, reset)
- ✅ Recuperação de senha para contas locais, com token opaco armazenado como hash, uso único, expiração em 30 minutos e resposta que não revela se o e-mail existe
- 🔵 Revogação das sessões já abertas após redefinir senha ainda não está implementada (ADR-0005)
- 🔵 Verificação de email: scaffolding existente, sem fluxo conectado
- ✅ Logout seguro com limpeza de cookies
- ✅ Logout e troca de sessão cancelam consultas e limpam o cache privado para impedir que dados da conta anterior reapareçam em telas abertas
- ✅ Persistência de provedor (LOCAL/GOOGLE) por usuário
- ✅ Avatar de perfil com upload de imagem para Cloudinary; contas Google usam a foto validada do provedor quando não há avatar próprio
- ✅ Atualização do avatar pela interface do perfil, com validação de formato e limite de 5 MB

### 🍔 Catálogo e produtos

- ✅ Listagem de produtos com cache React Query
- ✅ Filtro por categorias: Hamburgueres, Bebidas, Porções
- ✅ Upload múltiplo de imagens com validação server-side
- ✅ Integração Cloudinary com URLs assinadas
- ✅ Entidade `ProductsImage` para metadados de imagens
- ✅ Criação, listagem e exclusão de produtos; edição administrativa ainda pendente
- ✅ Imagem principal e secondary por produto

### 🛒 Carrinho de compras

- ✅ Carrinho persistido no banco, atrelado ao usuário
- ✅ Criação, atualização e remoção de itens
- ✅ Validação de duplicatas (um produto por usuário)
- ✅ Atualização automática de totais
- ✅ Drawer lateral com Zustand para estado global da UI

### 📦 Sistema de Pedidos

- ✅ Entidade `Order` com fluxos reais de atendimento e estado operacional: `PENDING`, `PREPARING`, `READY`, `DELIVERED` e `CANCELLED`
- ✅ Máquina de estados implementada em `OrderServiceMachine` com validação de transições permitidas (`PENDING -> PREPARING|CANCELLED`, `PREPARING -> READY|CANCELLED`, `READY -> DELIVERED`)
- ✅ Controle de pedidos por papel e posse: administradores alteram status, clientes visualizam apenas seus pedidos e a checagem de IDOR é tratada no backend
- ✅ Regras de cancelamento aplicadas: cliente só cancela em `PENDING`; admin pode cancelar em `PENDING` ou `PREPARING` conforme regra de negócio
- ✅ `OrderItem` com snapshots de nome, preço, imagem e quantidade no momento da compra para preservar integridade mesmo após alterações no catálogo
- ✅ `Order.customerName` registra o nome do cliente no momento da compra; os cards exibem cliente, nome e quantidade dos produtos, status, data, horário e total
- ✅ Cálculo de subtotal e total persistidos no pedido e checkout com montagem do pedido a partir do carrinho do usuário
- ✅ Serviço de notificação `notifyOrderStatusChanged` envia e-mail transacional ao dono após mudanças de status e cancelamentos confirmados; falha de e-mail não desfaz o pedido
- ✅ Integração com Resend para email de atualização de pedido, mantendo o fluxo de status desacoplado da transação principal do banco
- ✅ Listagem administrativa com filtro por status e interface frontend para acompanhamento visual dos pedidos
- ✅ Índices de banco para consultas rápidas por usuário e status do pedido

### 📊 Métricas administrativas — `/admin/analytics`

- 🟡 A navegação administrativa abre Métricas e Auditoria no desktop e no menu móvel.
- 🟡 A página administrativa apresenta total de pedidos, distribuição pelos cinco status, valor dos pedidos não cancelados e ticket médio simulado.
- 🟡 Filtros incluem os últimos 7 ou 30 dias e um intervalo personalizado inclusivo no início e exclusivo no fim, no fuso `America/Sao_Paulo`, limitado a 366 dias.
- 🟡 A evolução diária aparece em gráficos SVG e em uma tabela acessível. A API agrupa os dados no PostgreSQL e retorna somente agregados, sem enviar pedidos individuais ou dados pessoais ao navegador.
- 🟡 Pedidos cancelados entram nas contagens, mas não no valor nem no ticket médio. Os valores usam centavos e não representam receita recebida, pois o pagamento continua simulado.
- 🟡 A página é exclusiva para administradores. React Query mantém cache privado por usuário, sessão e período, atualiza dados vencidos ao refocar e invalida métricas após mudanças locais de pedidos.
- A validação e os limites da entrega estão no [relatório RF-44](docs/reports/RF-44-admin-analytics.md) e na [ADR-0006](docs/architecture/adr/0006-dashboard-analytics-administrativo.md).

### 🧾 Auditoria administrativa

- ✅ A página `/admin/audit-logs`, acessível pela navegação administrativa, consulta registros persistentes de criação/exclusão de produtos e mudanças/cancelamentos administrativos de pedidos.
- ✅ Cada evento guarda o ID estável do administrador (`actorId`), seu nome no momento do registro (`actorName`), a entidade, a ação, o horário e um resumo permitido dos valores anteriores/novos. A consulta não expõe perfil, credenciais ou payloads completos.
- ✅ A tela filtra por ação, tipo de entidade e período, navega por cursor e apresenta estados de carregamento, vazio e erro com nova tentativa. A API exige sessão e privilégio administrativo atuais e envia `private, no-store`.
- ✅ A alteração administrativa e o evento de auditoria são gravados na mesma transação; se a gravação do evento falha, a alteração do banco é revertida. O cancelamento do cliente não é registrado como ação administrativa.
- A política, os limites operacionais e a evidência de validação estão no [relatório RF-45](docs/reports/RF-45-admin-audit.md) e na [ADR-0007](docs/architecture/adr/0007-auditoria-administrativa-persistente.md).

### 🔎 SEO básico

- ✅ Título, descrição, diretiva de indexação, URL canônica e metadados Open Graph definidos por página
- ✅ Página inicial indexável com dados estruturados JSON-LD do tipo `FoodService`
- ✅ `robots.txt` restringe páginas de autenticação e pedidos; `sitemap.xml` publica a página inicial
- ✅ URL pública configurável pela variável `VITE_SITE_URL`

### 🛠️ Ferramentas de desenvolvimento

- ✅ Testes unitários e de integração com Vitest; jornadas de navegador com Playwright
- ✅ ESLint com plugin de segurança
- ✅ Prisma ERD generator para documentação
- ✅ Hook de pre-commit versionado e quality gate local
- ✅ CI com lint, formatação, testes e build; não há workflow ativo de deploy

---

## 🛠️ Tecnologias utilizadas

### Frontend

- React 19
- TypeScript
- Vite 8
- Tailwind CSS 4
- React Router DOM 7
- React Hook Form
- Zod
- React Query + Devtools
- Zustand
- Axios
- Sonner
- Chadcn-ui
- lucide-react e react-icons

### Backend

- Node.js
- Express 5
- TypeScript
- tsx
- Prisma ORM
- PostgreSQL
- jose para autenticação JWT
- bcrypt-ts para hash de senhas
- cookie-parser, cors e dotenv
- Zod para validação
- Multer para processar requisições HTTP do tipo multipart/form-data
- file-type para analisar os magic numbers (bytes iniciais do arquivo)
- Cloudinary SDK para armazenamento e serviço de imagens
- Middleware de upload de arquivos com validação de magic bytes, mimetype e tamanho

---

## 🧱 Arquitetura e estrutura

### Frontend da aplicação

```text
front-end/src/
├── pages/                 # telas públicas, pedidos e administração
│   └── admin/             # Analytics e AuditLogs
├── components/            # catálogo, carrinho, pedidos e gráficos
├── hook/                  # consultas e mutations TanStack Query
├── shared/
│   ├── routes/            # rotas React Router
│   ├── schemas/           # validação de formulários e contratos
│   ├── services/api/      # chamadas HTTP por domínio
│   └── stores/            # estado de interface em Zustand
└── types/                 # tipos e schemas de resposta
```

### Backend da API

```text
back-end/src/
├── routes/                # composição dos endpoints e middlewares
├── controllers/           # entrada e saída HTTP
├── services/              # regras de negócio e orquestração
├── repositories/          # acesso ao Prisma e transações
├── schemas/               # validação de body, query e parâmetros
├── dtos/                  # contratos explícitos de resposta
├── middlewares/           # sessão, autorização e erros
├── config/                # JWT e ambiente
└── tests/                 # suites unitárias e de integração

back-end/prisma/
├── schema.prisma          # modelo PostgreSQL
└── migrations/            # histórico de alterações do schema e dados
```

### 🎯 Padrões e boas práticas adotadas

### Backend

- **Arquitetura em camadas**: Controllers (roteamento) → Services (regra de negócio) → Repositories (persistência)
- **Tratamento de erros centralizado**: Classe `AppError` + middleware errorHandler
- **Validação em duas camadas**: Zod schemas no frontend _e_ backend
- **Tratamento de erros Prisma**: Tradução de erros do banco para erros de aplicação
- **AsyncHandler**: Wrapper para evitar try/catch repetitivo nas rotas
- **Rate limiting**: express-rate-limit para proteger endpoints sensíveis
- **Upload seguro**: Validação de magic bytes, mimetype e tamanho antes de Cloudinary
- **Segurança**: Helmet, CORS configurado, cookies httpOnly/secure

### Frontend

- **React Query**: Cache e sincronização de dados assíncronos
- **Zustand**: Estado global apenas para UI (não duplicar cache do servidor)
- **Axios**: Chamadas à API com cookie de sessão; respostas de sessões antigas são canceladas/rejeitadas
- **React Hook Form + Zod**: Validação de formulários performática
- **React Router**: Proteção de rotas com AuthGate
- **Sonner**: Feedback visual de sucesso/erro
- **TailwindCSS 4**: Utilitários CSS com design system

### 🔒 Segurança implementada (OWASP Top 10)

- ✅ **Injeção**: Prepared statements via Prisma ORM
- ✅ **Autenticação**: JWT em cookie httpOnly com expiração; refresh token e revogação após reset permanecem propostos (ADR-0005)
- ✅ **Dados sensíveis expostos**: Variáveis de ambiente, nunca hardcode
- ✅ **XML External Entity (XXE)**: Não usa parser XML inseguro
- ✅ **Acesso controlado**: RBAC (admin vs user), middlewares de proteção
- ✅ **Má configuração de segurança**: Helmet, CORS, cookies seguros
- ✅ **XSS**: React escape automático, validação de inputs
- ✅ **Deserialização insegura**: Nunca usa eval(), serialização segura
- ✅ **Log e monitoramento**: Tratamento de erros, logs estruturados
- ✅ **Upload de arquivos inseguros**: Validação de magic bytes, Cloudinary

### 🧪 Testes e qualidade

#### Testes implementados

- Testes unitários backend em `back-end/src/tests/unit/`, incluindo pedidos, recuperação de senha, auditoria, analytics e autorização de sessão.
- Testes de integração backend em `back-end/src/tests/integration/`, incluindo PostgreSQL para pedidos, analytics e auditoria.
- Testes de interface frontend com Vitest/Testing Library e jornadas E2E com Playwright.
- Cobertura configurada pelo Vitest; a existência de testes não certifica execução ou validação em ambiente real.
- Linting: ESLint com regras de segurança (eslint-plugin-security)

#### Comandos de teste

As suítes de integração backend podem limpar dados. Execute testes com banco
somente após comprovar um PostgreSQL descartável e a guarda/autorização descritas
no [Guia de Validação](docs/qa/GUIA_VALIDACAO_FUNCIONALIDADES.md). Para rodar os
unitários sem carregar `.env`, use `bun --no-env-file run test -- src/tests/unit`.

```bash
cd back-end
bun --no-env-file run test -- src/tests/unit  # Unitários sem carregar .env
bun run build

cd front-end
bun --no-env-file run test:run
bun run build
bun run test:e2e:typecheck
bun run test:e2e         # Somente com banco descartável autorizado
```

### 🏗️ Arquitetura geral do sistema

```mermaid
flowchart TB
    subgraph Frontend[Frontend Layer]
        UI[React and Vite]
        RQ["TanStack Query: server state and private cache"]
        ZST["Zustand: interface state"]
        RT["React Router: public and admin pages"]
    end

    subgraph Backend[Express API]
        MW["Routes and middleware: validation, session, admin access"]
        CT[Controllers]
        SV["Services: business rules"]
        RP["Repositories: Prisma and transactions"]
    end

    subgraph Infra[Infraestrutura & Serviços]
        DB[(PostgreSQL + Prisma)]
        CLD["Cloudinary (Imagens)"]
        RSM["Resend (e-mails)"]
        FB["Firebase Authentication"]
        FBA["Firebase Admin: token verification"]
    end

    UI --> RQ --> AX[Axios] --> MW --> CT --> SV --> RP --> DB
    UI --> RT
    UI --> ZST
    FB -->|Firebase ID token| AX
    SV -->|verify ID token| FBA
    SV --> CLD
    SV --> RSM
```

### 📊 Modelo de dados — Entidades e relacionamentos

```mermaid
erDiagram
    User {
        uuid id PK
        string name
        string email UK
        string password
        boolean admin
        AuthProviders provider
        string avatarUrl
        string avatarKey
        datetime deletedAt
        datetime createdAt
        datetime updatedAt
    }

    Products {
        cuid id PK
        string name
        string description
        int price
        string category
        datetime createAt
    }

    ProductsImage {
        cuid id PK
        string url
        string key
        string mimeType
        int size
        boolean isPrimary
        string productId FK
    }

    CartItem {
        cuid id PK
        string userId FK
        string productId FK
        int quantity
        datetime createdAt
    }

    Order {
        uuid id PK
        string userId FK
        string customerName
        OrderStatus status
        int total
        datetime deletedAt
        datetime createdAt
    }

    OrderItem {
        cuid id PK
        string orderId FK
        string productId FK
        string productName
        int unitPrice
        int quantity
        int subtotal
    }

    PasswordResetToken {
        cuid id PK
        string userId FK
        string tokenHash UK
        datetime expiresAt
        datetime usedAt
    }

    Payment {
        uuid id PK
        string orderId FK
        PaymentStatus status
        string gatewayProvider
        string gatewayId
        datetime createdAt
    }

    AuditLog {
        uuid id PK
        string actorId
        string actorName
        AuditAction action
        AuditEntityType entityType
        string entityId
        json before
        json after
        string requestId
        datetime createdAt
    }

    User ||--o{ CartItem : "possui"
    User ||--o{ Order : "cria"
    User ||--o{ PasswordResetToken : "solicita"
    Products ||--o{ ProductsImage : "tem"
    Products ||--o{ CartItem : "adiciona"
    Products ||--o{ OrderItem : "pertence"
    Order ||--o{ OrderItem : "contém"
    Order ||--o| Payment : "tem pagamento simulado"
```

### 🔄 Fluxo de autenticação e dados

```mermaid
sequenceDiagram
    actor Usuário
    participant Frontend as Navegador
    participant Firebase as Firebase Authentication
    participant API
    participant Auth as Serviço de autenticação
    participant DB as PostgreSQL

    Usuário->>Frontend: Inicia login local ou Google
    alt Conta local
        Frontend->>API: Envia credenciais de login
        API->>Auth: Valida senha com bcrypt
    else Conta Google
        Frontend->>Firebase: Autentica com Google
        Firebase-->>Frontend: Retorna Firebase ID token
        Frontend->>API: Envia ID token ao backend
        API->>Auth: Solicita verificação da identidade
        Auth->>Firebase: Firebase Admin verifica o ID token
        Firebase-->>Auth: Identidade e e-mail verificado
    end
    Auth->>DB: Consulta/vincula usuário e privilégio atual
    DB-->>Auth: Retorna identidade da aplicação
    Auth->>API: Emite JWT de sessão próprio
    API-->>Frontend: Define cookie httpOnly
    Frontend->>API: Requisição autenticada com cookie enviado pelo navegador
    API->>DB: Verifica usuário ativo e privilégio atual
    API->>DB: Busca dados solicitados
    DB-->>API: Retorna dados
    API-->>Frontend: Resposta JSON
    Frontend-->>Usuário: Renderiza dados
```

### 📊 Fluxo de dados das métricas administrativas

```mermaid
sequenceDiagram
    actor Admin as Administrador
    participant UI as Analytics.tsx
    participant Query as useAdminAnalytics
    participant API as GET /admin/analytics/summary
    participant Service as Admin analytics service
    participant Repo as Repository
    participant DB as PostgreSQL

    Admin->>UI: Abre /admin/analytics e escolhe o período
    UI->>Query: Solicita de/to (datas civis)
    Query->>API: GET com from e to, chave privada por usuário/sessão/período
    API->>API: requireAuth e requiredAdmin
    API->>Service: Valida intervalo (1–366 dias)
    Service->>Repo: Solicita agregação
    Repo->>DB: Uma consulta agrupa pedidos por dia local e status
    Note over DB: Usa createdAt, status atual e America/Sao_Paulo
    DB-->>Repo: Contagens e valores agregados
    Repo-->>Service: Resultados em inteiros de centavos
    Service->>Service: Inclui dias/status vazios e calcula total/ticket
    Service-->>API: DTO sem pedidos individuais ou PII
    API-->>Query: Resposta private, no-store
    Query-->>UI: Atualiza cards, distribuição, gráficos e tabela
    Note over Query: Cache privado por 30 s, refoco revalida e mutations de pedidos invalidam
```

Os cancelados permanecem na contagem por status, mas ficam fora do valor e do
ticket médio. O intervalo selecionado é `[início, fim)`; os presets incluem hoje.
Esses valores descrevem pedidos simulados, não receita recebida.

### 🧾 Fluxo de gravação e consulta da auditoria

```mermaid
sequenceDiagram
    actor Admin as Administrador
    participant UI as Administração
    participant API as API Express
    participant Service as Service de produto/pedido
    participant Audit as auditService
    participant DB as PostgreSQL
    participant Query as useAuditLogs

    Admin->>UI: Cria/remove produto ou altera/cancela pedido
    UI->>API: Envia mutation autenticada
    API->>API: requireAuth e valida admin atual
    API->>Service: Executa regra da operação
    Service->>DB: Abre transação e aplica alteração
    Service->>Audit: Monta evento permitido na mesma transação
    Audit->>DB: Grava actorId, actorName, ação, entidade e resumo permitido
    DB-->>Service: Confirma alteração e evento juntos
    Service-->>UI: Retorna sucesso após commit

    Admin->>UI: Abre /admin/audit-logs ou aplica filtros
    UI->>Query: Solicita ação, entidade, período e cursor
    Query->>API: GET /admin/audit-logs
    API->>API: Exige sessão/admin e valida filtros e cursor
    API->>DB: Consulta ordenada por data/ID com limite e cursor
    DB-->>API: Registros da página
    API-->>Query: DTO { items, nextCursor }, private/no-store
    Query-->>UI: Mostra responsável, ação, entidade e resumo
    Note over Query: Cache privado por usuário/sessão/filtros, troca de sessão limpa dados antigos
```

Se a gravação do evento falhar, a transação reverte a operação administrativa. O
endpoint de leitura retorna páginas de até 100 eventos (20 por padrão); o cursor
combina data e ID para manter a ordem estável. O backend aceita filtros adicionais
por ID da entidade e ator; a interface expõe ação, tipo da entidade e período.

### Fluxo principal do usuário

1. O usuário acessa a aplicação e é direcionado para login ou cadastro.
2. Após autenticar-se, o sistema valida o token e libera o acesso às páginas protegidas.
3. O usuário navega pelo catálogo, filtra produtos por categoria e escolhe itens.
4. Os itens selecionados são adicionados ao carrinho e calculados em tempo real.
5. No checkout, o sistema cria o pedido a partir do carrinho, persiste snapshots dos itens e do nome do cliente e limpa o carrinho após a criação.

---

## ▶️ Como executar

### Pré-requisitos

- Node.js 24 (versão usada nas validações locais)
- Bun 1.4.2, com lockfiles próprios por pacote
- PostgreSQL rodando localmente

### 1. Clonar o repositório

```bash
git clone <url-do-repositorio>
cd casa-do-hamburger
```

### 2. Backend

```bash
cd back-end
bun install
# ou: npm install
```

Crie um arquivo `.env` com as variáveis abaixo:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/casa-do-hamburger"
JWT_SECRET="sua-chave-secreta"
PORT=3000
NODE_ENV="development"
FRONTEND_URL="http://localhost:5173"

# Cloudinary (Upload de imagens)
CLOUDINARY_CLOUD_NAME="seu-cloud-name"
CLOUDINARY_API_KEY="sua-api-key"
CLOUDINARY_API_SECRET="seu-api-secret"
```

Use os nomes de variáveis dos `.env.example` e uma chave JWT aleatória de pelo
menos 32 bytes. Configure também Resend (`RESEND_API_KEY`, `RESEND_FROM_EMAIL`) e
Firebase Admin conforme o ambiente; os valores acima são placeholders, não uma
configuração completa. Nunca use credenciais reais em testes automatizados.

Confira o destino do banco e revise as migrations antes de executá-las somente
no ambiente local autorizado. Não aplique este comando a banco compartilhado ou
de produção. Para testes com limpeza, siga a guarda e o isolamento do Guia de Validação.
Depois inicie o servidor:

```bash
bunx prisma generate
bunx prisma migrate dev
bun run dev
```

### 3. Frontend

```bash
cd ../front-end
bun install
# ou: npm install
bun run dev
```

A aplicação frontend fica disponível em `http://localhost:5173`.

---

## 🔒 Segurança e boas práticas

- Hash de senhas com bcrypt
- Tokens JWT assinados e enviados via cookie
- Validação de entrada com Zod
- Middleware de autenticação e autorização
- Separação de responsabilidades entre camadas
- Uso de variáveis de ambiente para dados sensíveis

---

## 🚧 Próximos passos — Roadmap

### Curto prazo

- [ ] Implementar webhooks para pagamento (Stripe/PIX)
- [ ] Adicionar mais testes de unidade e E2E (Playwright)
- [ ] Deploy em produção (Vercel + Render)

### Médio prazo

- [ ] Fechar validação integral do dashboard administrativo de analytics já implementado (RF-44)
- [ ] Sistema de avaliações de produtos
- [ ] Cupons de desconto e promoções
- [ ] Notificações em tempo real (Socket.io)

### Longo prazo

- [ ] Módulo de gestão de estoque
- [ ] Integração com sistemas de entrega
- [ ] App mobile (React Native)

---

## 📈 Performance e otimizações

- **React Query**: Caching de dados, deduplicação de requisições
- **Bundle analysis**: Vite com tree shaking, código dividido por rotas
- **Imagens**: Upload otimizado para WebP, Cloudinary auto-otimização
- **Banco de dados**: Índices em todas as foreign keys, consultas otimizadas
- **Server**: Streaming de responses, compressão gzip

---

## 📋 Regras de negócio implementadas

1. Apenas administradores podem criar e deletar produtos; edição ainda pendente
2. Tokens de reset de senha são single-use e expiram em 30 minutos
3. Um usuário não pode adicionar o mesmo produto duas vezes no carrinho
4. Itens de pedido permanecem mesmo que o produto seja deletado (snapshot)
5. Emails de login social são únicos, não podem duplicar contas locais
6. Upload de imagens só aceita formatos: JPG, PNG, WebP (validação server-side)
7. Métricas administrativas agrupam pedidos por criação e status atual; cancelados não compõem o valor simulado nem o ticket médio
8. Ações administrativas de produto e pedido são registradas com o ator e o resumo permitido na mesma transação da alteração

---

## 📝 Convenções de desenvolvimento

- `feat:` para novas funcionalidades
- `fix:` para correções
- `docs:` para documentação
- `refactor:` para refatorações
- `style:` para ajustes visuais ou de formatação
- `test:` para testes

---

## 📸 Demonstrações

Abaixo, estão alguns demonstrativos da aplicação funcionando em desenvolvimento. Os vídeos demonstram algumas das principais funcionalidades do projeto, não se limitando a elas.

### Demo Visão geral do projeto

https://github.com/user-attachments/assets/f703e712-efbb-4222-b4a9-077a254635f5

### Demo login usuário local e login usuário Google

https://github.com/user-attachments/assets/4974f702-13d4-4459-bd3b-45f4e64c23db

### Demo Testando Responsividade

https://github.com/user-attachments/assets/31a142a0-a578-4bc2-8439-059ff899dd8a

### Demo Cadastro de nova bebida

https://github.com/user-attachments/assets/f4df7dbe-6121-4486-ba12-6155fd7ba9b6

### Demo Cadastro de uma porção e exclusão de um hambúrguer

https://github.com/user-attachments/assets/7620e08c-5785-4cc6-9851-c272b56a97e7

### Demo Gerenciamento de Ordens por usuários

https://github.com/user-attachments/assets/9b118d56-0f0f-49fa-aa59-99bf1dc85f89

### Demo Gerenciamento de pedidos e máquina de estados

https://github.com/user-attachments/assets/d6908a65-f9c3-4eb4-a61e-5f67a4d49903

## Demo rate limiter

https://github.com/user-attachments/assets/ac7216b5-c343-4ac6-9170-5699aa1f9ed8

### Autenticação

| Tela  | Visual                                                          |
| ----- | --------------------------------------------------------------- |
| Login | ![Tela de login](front-end/public/screenshots/logIn-screen.png) |

| Cadastro | ![Tela de cadastro](front-end/public/screenshots/signUp-screen.png) |

| Validação de senha | ![Senha forte](<front-end/public/screenshots/password-strenght-meter(strong-pass).png>) |

| Esqueceu a senha? | ![Esqueceu senha](front-end/public/screenshots/forgot-password-screen.png) |

| Sugestão de senha forte | ![Popover de senha](<front-end/public/screenshots/sigUp-fomr(popover).png>) |
| Reset Password Token | ![Reset Password Token](front-end/public/screenshots/reset-password-token.png) |
| Reset Password Token | ![Reset Password Token](front-end/public/screenshots/password-reset-screen.png) |
| Reset Password email | ![Reset Password Email](front-end/public/screenshots/email-password-reset.png) |

### Catálogo e experiência principal

| Tela                                | Visual                                                                                 |
| ----------------------------------- | -------------------------------------------------------------------------------------- |
| Home sem autenticação (Hamburguers) | ![Home pública](front-end/public/screenshots/non-admin-login-hamburguers-homepage.png) |

| Home sem autenticação (bebidas) | ![Home pública](front-end/public/screenshots/non-login-bebidas-homepage.png) |
| Home sem autenticação (porções) | ![Home pública](front-end/public/screenshots/non-login-porcoes-homepage.png) |

| Home com usuário autenticado (hamburguers) | ![Home autenticada](front-end/public/screenshots/admin-login-hamburguers-homepage.png) |
| Home com usuário autentificado (bebidas) | ![Home autenticada](front-end/public/screenshots/admin-login-bebidas-homepage.png) |
| Home com usuário autentificado (porções) | ![Home autenticada](front-end/public/screenshots/admin-login-porcoes-homepage.png) |

### Carrinho

| Carrinho em uso | ![Carrinho com itens](front-end/public/screenshots/login-homepage-with-admin-role_cart.png) |

| Itens que serão pedidos | ![Adiciona Produtos](front-end/public/screenshots/items-que-serao-pedido.png) |

| Janela de adcionar produto | ![Adiciona Produtos](front-end/public/screenshots/add-product-modal.png) |

| Tratamento de erros na janela de adicionar produtos | ![Validações inputs](<front-end/public/screenshots/add-product-modal(with_validation).png>) |

### Pedidos e administração

O controle dos pedidos é feito pelo administrador do sistema

> obs.: onde está o id (valores aleatórios ao lado do status do produto) irá o nome do usuário que fez a ordem

| Tela                          | Visual                                                              |
| ----------------------------- | ------------------------------------------------------------------- |
| Gestão de pedidos (pendentes) | ![Pedidos ](front-end/public/screenshots/cardPedidos-pendentes.png) |

| Gestão de pedidos (preparando) | ![Pedidos](front-end/public/screenshots/cardPedidos-sem-pedidos-preparando.png) |

| Gestão de pedidos (preparando) | ![Pedidos](front-end/public/screenshots/cardPedidos-preparando.png) |

| Gestão de pedidos (prontos) | ![Pedidos](front-end/public/screenshots/cardPedidos-prontos.png) |

| Gestão de pedidos (cancelados) | ![Pedidos](front-end/public/screenshots/cardPedidos-cancelados.png) |
| Gestão de pedidos (entregues) | ![Pedidos](front-end/public/screenshots/cardPedidos-entregues.png) |

### Nomeação

- **Componentes React**: PascalCase (`Header.tsx`)
- **Funções/Variáveis**: camelCase (`handleLogout`)
- **Constantes**: UPPER_SNAKE_CASE (`ICON_CONFIG`)
- **Tipos/Interfaces**: PascalCase (`CartItemsProps`) & (`ProductsInterface`)

---

## 🤝 Contribuindo

Este é um projeto de aprendizado pessoal. Sinta-se à vontade para:

- Forkar e adaptar para seus próprios projetos
- Sugerir melhorias via issues
- Compartilhar seus aprendizados

---

## 📄 Licença

Este projeto é aberto para fins educacionais. Sinta-se livre para usar como base para seus próprios projetos.

---

## 💡 Recursos de Aprendizado Utilizados

- [Documentação React](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Prisma Documentation](https://www.prisma.io/docs/)
- [Express Guide](https://expressjs.com/)
- [Zod Documentation](https://zod.dev)
- [JWT Best Practices](https://tools.ietf.org/html/rfc7519)

---

## 👨‍💻 Autor

Desenvolvido como projeto de aprendizado fullstack | 2026

---

Obrigado por visitar! Se este projeto foi útil, considere deixar uma ⭐
