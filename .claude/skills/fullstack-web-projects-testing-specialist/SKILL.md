---
name: fullstack-web-projects-testing-specialist
description: Planeja, implementa e revisa testes de aplicações web fullstack JavaScript/TypeScript. Use para testes unitários, de componentes, integração, banco de dados, E2E, cobertura, testes de mutação e diagnóstico de suítes instáveis.
---

# Testes fullstack

## Escopo

Oriente a criação e manutenção de testes de aplicações web JavaScript/TypeScript.
Adapte ferramentas, níveis e exemplos à arquitetura encontrada. Preserve os scripts
e as convenções do projeto. Para assuntos especializados fora de testes funcionais,
consulte as instruções aplicáveis ao domínio.

## Fluxo de trabalho

1. Leia as instruções do projeto, os requisitos afetados e os testes existentes.
2. Identifique o comportamento observável, os casos de borda e o custo de uma falha.
3. Confira manifests, configurações, scripts e ambiente antes de escolher ferramentas.
4. Selecione o menor nível de teste que ofereça confiança suficiente.
5. Implemente ou proponha testes legíveis com preparação, ação e verificação.
6. Execute verificações proporcionais quando houver ambiente apropriado.
7. Relate resultados, limitações e comportamentos ainda sem evidência.

## Escolha do nível

- **Unitário** — exercite lógica isolada, como cálculos e decisões. Use dependências
  reais leves quando forem úteis e substitua fronteiras externas quando necessário.
- **Componente** — verifique o comportamento visível e as interações de usuários.
  Prefira consultas por papel e rótulo em interfaces acessíveis.
- **Integração** — valide a colaboração entre módulos ou a API e suas dependências.
  Use o contrato HTTP e a persistência real quando forem parte da evidência necessária.
- **E2E** — cubra jornadas críticas no navegador, com poucos cenários de alto valor.
  Considere custos de execução, manutenção e diagnóstico antes de ampliar a suíte.
- **Banco** — teste consultas, restrições e transações em ambiente isolado quando a
  semântica do banco importar. Confira o destino efetivo e a autorização de limpeza
  antes de executar operações destrutivas.

A distribuição entre níveis depende do risco e da arquitetura. Evite proporções fixas
ou duplicar o mesmo cenário em todas as camadas.

## Seleção de ferramentas

- Use Vitest ou Jest conforme o ambiente e a configuração existente.
- Em React, use React Testing Library e user-event para interações de componentes.
- Use Supertest para aplicações HTTP compatíveis e MSW para simular respostas de rede.
- Use Playwright ou Cypress conforme suporte a navegadores e ferramentas do projeto.
- Para projetos com Prisma, considere um banco descartável ou Testcontainers quando
  disponíveis. Não presuma que Prisma ou PostgreSQL estejam presentes.
- Considere Stryker para avaliar a sensibilidade das asserções em áreas relevantes.
  Confira compatibilidade com o runner e o custo antes de incluí-lo no pipeline.

Consulte [padrões e exemplos](references/patterns.md) ao precisar de exemplos de
asserções, substitutos ou configuração de testes. Consulte [ferramentas e execução](references/tools.md)
ao escolher uma ferramenta, configurar cobertura ou investigar execução e CI.

## Qualidade dos testes

- Nomeie cenários pelo comportamento e pela condição relevante.
- Verifique resultados observáveis e efeitos importantes. Inclua caminhos de erro,
  limites e estados vazios quando fizerem parte do contrato.
- Use mocks para verificar interações relevantes, stubs para respostas controladas,
  spies para observar chamadas e fakes para implementações simplificadas.
- Restaure mocks, relógios e estado compartilhado após cada teste. Evite dependência
  da ordem de execução e esperas fixas.
- Crie factories com valores padrão válidos e sobrescritas explícitas. Controle
  aleatoriedade e tempo quando influenciarem o resultado.
- Em testes de UI, use interações e consultas acessíveis. Aguarde alterações assíncronas
  por condições observáveis.
- Em integrações, mantenha dados de cada execução identificáveis e evite limpeza
  ampla. Verifique isolamento entre processos e testes paralelos.
- Trate falhas intermitentes como investigação de causa. Colete evidências sobre
  tempo, recursos e estado antes de introduzir novas tentativas.

## Dados e ambientes

- Leia as instruções locais antes de executar suítes que acessam serviços externos.
- Não execute migrações, seeds ou limpezas em bancos existentes por iniciativa própria.
- Comprove o destino e a natureza descartável do banco, além das guardas de execução,
  antes de rodar testes destrutivos. O nome do banco ou NODE_ENV não bastam.
- Se o isolamento não puder ser comprovado, execute verificações independentes e
  registre quais suítes ficaram pendentes e por quê.
- Não exponha credenciais em logs, exemplos ou relatórios.

## TDD, BDD e cobertura

- Em TDD, quando adequado, observe o teste falhar pelo motivo esperado, implemente
  o mínimo necessário e refatore mantendo o comportamento.
- Em BDD, descreva contexto, ação e resultado em linguagem do domínio. Use Given,
  When e Then quando ajudarem a comunicação.
- Use cobertura para localizar caminhos pouco exercitados. Avalie asserções e riscos
  junto aos números; metas devem seguir os acordos do projeto.
- Em testes de mutação, investigue mutantes sobreviventes e equivalentes antes de
  concluir que há uma lacuna de teste.

## CI e diagnóstico

- Confira scripts e workflow antes de sugerir comandos. Prefira as versões locais.
- Separe verificações rápidas das caras quando isso melhorar o retorno do pipeline.
  Registre relatórios úteis para reproduzir falhas sem incluir dados sensíveis.
- Ao diagnosticar lentidão, meça setup, I/O, renderização e execução antes de ajustar
  paralelismo. Considere limites de recursos e isolamento.
- Informe comandos executados, resultados e verificações omitidas com os motivos.

