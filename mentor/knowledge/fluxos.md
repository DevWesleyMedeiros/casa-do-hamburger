# Fluxos

## Requisição autenticada
```mermaid
sequenceDiagram
    participant F as React
    participant A as requireAuth
    participant DB as PostgreSQL
    F->>A: cookie httpOnly user_section
    A->>A: valida JWT HS256 (exp e iat obrigatórios)
    A->>DB: busca usuário ativo
    DB-->>A: id e admin atuais
    A-->>F: 401 ou segue para o controller
```

## Checkout (POST /orders)
```mermaid
sequenceDiagram
    participant F as React
    participant S as order.service
    participant DB as PostgreSQL
    F->>S: POST /orders (sem valores)
    S->>DB: transação + FOR UPDATE na linha do User
    DB-->>S: itens do carrinho
    S->>S: snapshot e total em centavos
    S->>DB: cria Order, OrderItem e Payment SIMULATED
    S->>DB: apaga o carrinho
    S-->>F: 201 com o pedido
```

## Status do pedido
```mermaid
stateDiagram-v2
    [*] --> PENDING
    PENDING --> PREPARING
    PENDING --> CANCELLED
    PREPARING --> READY
    PREPARING --> CANCELLED
    READY --> DELIVERED
```

## Redefinição de senha
```mermaid
flowchart LR
    A[forgot-password] --> B{conta LOCAL ativa com senha?}
    B -- não --> R[resposta neutra]
    B -- sim --> C[gera token e salva só o hash] --> D[Resend envia link] --> R
    E[reset-password] --> F[consome token e troca a senha na mesma transação]
```
