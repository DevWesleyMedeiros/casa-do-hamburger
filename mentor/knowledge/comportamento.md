# Comportamento das features (lido no código em cfc618c)

## Sessão
- JWT de 7 dias em cookie `user_section`. O privilégio `admin` é relido do banco a cada requisição.
- Não há refresh token.
- Requisições que alteram dados passam por `mutationOrigin` (Origin, Referer, Sec-Fetch-Site).

## Rate limit (`middlewares/rateLimiter.ts`, em memória: zera ao reiniciar)
| Rota | Por IP | Direcionado |
|---|---|---|
| login | 20 / 15 min | 5 / 15 min |
| register | 10 / 1 h | 5 / 1 h |
| forgot-password | 20 / 1 h | 3 / 1 h por e-mail |
| reset-password | 20 / 1 h | não há |
| google | 20 / 15 min | 5 / 15 min |

A validação Zod roda antes do limiter: corpo inválido não consome cota.

## Carrinho
- Todas as rotas exigem login. Mutações usam `withUserLock`.
- Atualização de quantidade: inteiro mínimo 1, sem máximo no schema.

## Pedidos
- O servidor calcula o total. Carrinho vazio retorna 400.
- Cliente só vê os próprios pedidos; acessar o de outro retorna 404 (não revela que existe).
- `GET /orders`: admin vê todos (aceita `?status=`); usuário comum vê os seus.
- Cancelar: cliente só em PENDING; admin em PENDING ou PREPARING.
- Transição inválida: 422. Status alterado por outra requisição: 409.
- A auditoria de cancelamento é gravada quando quem cancela é o admin.
- Notificação por e-mail ao dono do pedido; a falha não deve derrubar a resposta.

## Senha
- Resposta de forgot-password não revela se o e-mail existe. Conta GOOGLE não recebe reset.
- Conta Google possui dados de login próprios atrelados à conta do usuário ao uuid do Firebase que gera o cookie para sessão atual
