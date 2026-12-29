# Banco de dados (fonte: `back-end/prisma/schema.prisma`)

```mermaid
erDiagram
    User ||--o{ CartItem : tem
    User ||--o{ Order : faz
    User ||--o{ PasswordResetToken : recebe
    User ||--o{ EmailVerificationToken : recebe
    Products ||--o{ ProductsImage : possui
    Products ||--o{ CartItem : referencia
    Products |o--o{ OrderItem : "SetNull"
    Order ||--o{ OrderItem : contem
    Order ||--o| Payment : "orderId único"
```

| Tabela | Campos-chave | Observação |
|---|---|---|
| User | email único, password?, admin, provider, firebaseUid? único, deletedAt | senha nula em conta só Google |
| Products | price Int, category | dinheiro em centavos; o campo de data é `createAt` |
| ProductsImage | url, key, isPrimary | cascata ao apagar produto |
| CartItem | único (userId, productId), quantity | adicionar de novo incrementa |
| Order | customerName, status, total, deletedAt | índices em userId e status |
| OrderItem | productName, productImageUrl, unitPrice, quantity, subtotal | snapshot: nunca recalcular pelo produto atual |
| Payment | status, gatewayProvider?, gatewayId? | hoje sempre SIMULATED |
| PasswordResetToken | tokenHash único, expiresAt, usedAt | tabela `password_reset_tokens` |
| AuditLog | actorId, actorName, action, entityType, before, after, requestId | sem chave estrangeira, para preservar histórico |

AuditAction: PRODUCT_CREATED, PRODUCT_DELETED, ORDER_STATUS_CHANGED, ORDER_CANCELLED.
