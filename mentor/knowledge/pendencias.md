# Pendências e divergências (cfc618c). Reconfirme antes de agir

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

Se o usuário pedir por divergências encontradas no projeto, o agente irá acionar sua skill correspondete e irá adiconar aqui nessa listagem no documento pendencias.md para posteriormente o usuário ajustá-las

1. README cita compressão gzip; não há dependência nem uso de `compression` em `app.ts`.
2. `.env.example` usa o Project ID `hambuguer`: conferir no console do Firebase se é o ID real.
