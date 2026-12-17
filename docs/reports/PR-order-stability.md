# Título sugerido

fix: stabilize orders, recovery, audit and session boundaries

Base: `develop`. Head: `feat/order-stability-customer-dashboard`.
Entrega incremental; manter o PR como draft enquanto o checkpoint estiver pendente.
Descrição preparada localmente; nenhum PR foi publicado nesta execução.

## Problema e comportamento final

Os cards ofereciam transições proibidas, falhas Axios ficavam sem feedback e
valores em centavos eram apresentados com divisão incorreta. A recuperação mostrava
sucesso mesmo sem completar a requisição, a atualização da auditoria permanecia em
páginas antigas e notificações podiam registrar erro bruto do provedor.

Restringe transições na UI, espera confirmação e revalida caches; corrige BRL;
valida a origem do reset antes de substituir token; informa falhas de transporte;
atualiza auditoria pela primeira página preservando filtros; mantém e-mails após
confirmação com logs seguros. A regressão também corrigiu loading acessível e
isolamento da tela montada ao trocar conta com mutation pendente.

Referências: RF-09/35/37/38/39/40/45/56/57, RN-ORDER-05/06,
RN-AUTH-13–16, RNF-10/14/20/27 e ADR-0004 revisada. Sem novo contrato HTTP,
dependência, schema/migration ou integração financeira.

## Validação

- 107 testes unitários backend e 49 frontend/DOM aprovados.
- Lint/formatação/quality gate aprovados; build backend, typecheck de testes backend,
  typecheck E2E e check:tooling aprovados. Build frontend aprovado fora do sandbox,
  com aviso de bundle >500 kB.
- [Guia e roteiros](../qa/GUIA_VALIDACAO_FUNCIONALIDADES.md).
- [Diagnóstico, commits e limites](order-stability-customer-dashboard.md).

## Checkpoint pendente

O mantenedor confirmou ausência de banco descartável autorizado. Integração, E2E,
persistência/rollback/concorrência reais, Resend/Firebase reais, responsividade e
screenshots novas não foram executados. Mocks não os substituem. As features de
sobremesas, edição, método simulado, dashboard do cliente e tabela/cidade-UF não
foram iniciadas, conforme a sequência obrigatória. Sem push/merge/deploy ou CI
remota declarada aprovada. Revogação de sessões após reset continua na ADR-0005.
