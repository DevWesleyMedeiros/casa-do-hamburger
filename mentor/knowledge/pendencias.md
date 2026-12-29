# Pendências e divergências (cfc618c). Reconfirme antes de agir.

## Ainda por iniciar ou completar

| Item                            | Referência        |
| ------------------------------- | ----------------- |
| Edição e soft delete de produto | RF-19, RF-42      |
| Disponibilidade/estoque         | RF-21             |
| Produtos configuráveis          | RF-22             |
| Refresh token                   | RF-11, RN-AUTH-05 |
| Gateway de pagamento e webhooks | RF-47 a RF-50     |
| Papéis ATTEND e DELIVER         | RN-RBAC-07/08     |
| Logs estruturados               | RNF-19            |
| Core Web Vitals                 | RNF-12            |
| Revogar sessões após reset      | ADR-0005          |
| Rate limit distribuído          | ADR-0001          |
| Assistente RAG                  | ADR-0002          |
| Deploy/CD                       | roadmap           |

## Divergências encontradas

Lista divergências encontradas no projeto com a regra de negócio. Por exemplo, implementações não concluídas, mas listadas no documento de requisitos com finalizadas (flag verde).

1. RF-29 (esvaziar carrinho) está 🟢, mas não achei rota para isso; o carrinho só é limpo no checkout.
2. README cita compressão gzip; não há dependência nem uso de `compression` em `app.ts`.
3. README cita deploy Vercel + Render; comentários de `app.ts` citam Railway.
4. README lista "testes E2E (Playwright)" como futuro, mas já existe `front-end/e2e/`.
5. Reset usa bcrypt com custo 10; o comentário cita 12 em produção.
6. `.env.example` usa o Project ID `hambuguer`: conferir no console do Firebase se é o ID real.
7. `.github/PULL_REQUEST_TEMPLATE.md` e AGENTS.md citam agentes em `.claude/` e `.codex/`, ausentes no repositório público.
