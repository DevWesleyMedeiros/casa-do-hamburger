# Ferramentas e execução

## Escolha conforme o projeto

| Necessidade | Opções | Considerações |
| --- | --- | --- |
| Runner | Vitest, Jest | Reutilize o runner e a transformação de módulos já configurados. |
| Componentes React | React Testing Library, user-event | Configure ambiente DOM e matchers conforme os testes. |
| HTTP | Supertest, MSW | Supertest exercita a aplicação HTTP; MSW simula respostas na fronteira de rede. |
| Navegador | Playwright, Cypress | Confira navegadores suportados, ambiente e integração com CI. |
| Persistência | Prisma, Testcontainers | Confira versões, runtime de containers e destino efetivo do banco. |
| Mutação | Stryker | Verifique suporte ao runner e limite o escopo pelo custo de execução. |
| Dados | Factories, Faker | Controle sementes quando a aleatoriedade afetar a reprodução. |

## Cobertura

Vitest e Jest oferecem opções de cobertura conforme versão e provedor. Confira
dependências e configuração existentes antes de sugerir comandos. Relatórios por
arquivo e ramificação ajudam a localizar lacunas. Analise também as asserções.

Exemplo de configuração parcial para uma versão compatível do Vitest

```ts
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html'],
    },
  },
});
```

Verifique se o provedor correspondente está instalado. Ajuste limites somente
conforme a política do projeto. Use scripts locais para executar a suíte.

## Mutação

Configure o runner compatível do Stryker para os arquivos relevantes. Analise
mutantes detectados, sobreviventes e sem cobertura. Um mutante equivalente pode
sobreviver mesmo com testes adequados. Avalie o custo antes de executar em CI.

## Banco e CI

Testcontainers pode fornecer um banco temporário quando o runtime estiver disponível.
Aponte explicitamente o cliente para a instância criada e verifique as guardas
antes de migrações ou limpezas. Feche clientes e containers mesmo após falhas.

No pipeline, confira a ordem dos scripts e os serviços realmente provisionados.
Separe suítes por custo quando útil, publique relatórios sem dados sensíveis e
registre falhas de infraestrutura separadamente das falhas de comportamento.

