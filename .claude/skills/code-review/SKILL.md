---
name: code-review
description: Revisa Pull Requests, diffs e mudanças concluídas em qualquer projeto. Avalia correção funcional, requisitos, segurança, testes, dados, performance, contratos e manutenibilidade. Use após uma implementação, ao abrir ou atualizar um PR, ou sempre que for solicitada uma revisão de código.
---

# Code Review

## Objetivo

Avaliar se as mudanças atendem ao objetivo esperado, integram-se corretamente ao projeto e introduzem riscos ou defeitos. Adapte a revisão à linguagem, arquitetura, stack e convenções encontradas no repositório; não presuma tecnologias ou ferramentas.

## Princípios

- Priorize comportamento, impacto no negócio, segurança e integridade dos dados; estilo vem por último.
- Reporte poucos problemas relevantes, com evidências e impacto concreto. Não procure defeitos hipotéticos para preencher a revisão.
- Avalie principalmente problemas introduzidos ou agravados pelas mudanças. Não atribua ao PR defeitos preexistentes sem relação com ele.
- Respeite requisitos, decisões arquiteturais e convenções documentadas. Não invente regras quando a documentação estiver ausente ou ambígua.
- Não comente formatação ou padrões que ferramentas já verificam, salvo quando a configuração ou o CI estiverem incorretos.
- Mantenha a revisão somente de leitura: não edite arquivos, não faça commits, pushes, merges, deploys ou alterações de configuração.

## Pirâmide de Prioridades do Review

Revise **sempre nessa ordem** — nunca inverta:

```
         /▲\
        /   \       ← 1. REGRA DE NEGÓCIO
       /─────\           O código faz o que o requisito manda?
      /       \
     /─────────\    ← 2. SEGURANÇA & DADOS (OWASP)
    /           \        IDOR, auth, exposição, sanitização, robustez
   /─────────────\
  /               \  ← 3. TESTES
 /─────────────────\     Existência, qualidade das asserções, borda, NFR
/───────────────────\
\                   /  ← 4. PERFORMANCE & COMPLEXIDADE
 \─────────────────/      N+1, algoritmos, queries, bundle
  \───────────────/
   \             /   ← 5. SEMÂNTICA DE API
    \───────────/         Consistência, contrato, sem breaking changes
     \─────────/
      \       /      ← 6. DESIGN & MANUTENIBILIDADE
       \─────/            SRP, DRY, acoplamento, coesão
        \   /
         X          ← 7. DOCUMENTAÇÃO
        / \              README, REGRAS_DE_NEGOCIO.md, ADR, comentários
       /   \
      /─────\        ← 8. CLAREZA & CONVENÇÃO
     /       \            Naming, estrutura, comentários
    /─────────\
   /           \     ← 9. ESTILO → delegue para Bash + ESLint/Prettier
  /─────────────\
 /───────────────\
/─────────────────\
```

## Fluxo de revisão

1. **Delimite o escopo.** Identifique o PR, sua branch base e a branch de origem. Revise o diff entre base e origem, incluindo arquivos renomeados e removidos. Se não houver PR, use o diff disponível e deixe explícito o escopo analisado. Não presuma que a branch base se chama `main` ou `master`, nem inclua alterações locais alheias ao PR.
2. **Entenda a intenção.** Leia título e descrição do PR, issue e critérios de aceite, quando existirem. Consulte instruções e documentos relevantes do projeto (por exemplo, `AGENTS.md`, `CONTRIBUTING.md`, regras de negócio, arquitetura, ADRs e documentação), além do código relacionado e dos testes existentes.
3. **Siga o fluxo afetado.** Examine o contexto ao redor das linhas alteradas, os chamadores, dependências, persistência e consumidores. Verifique efeitos ponta a ponta quando forem relevantes; não julgue um trecho isoladamente quando seu comportamento depender de outra camada.
4. **Avalie os riscos aplicáveis.** Considere as dimensões abaixo conforme o contexto do projeto. Não aplique checklists de tecnologias que o repositório não utiliza.
5. **Verifique sem alterar o ambiente.** Identifique os comandos existentes em scripts e CI. Quando for seguro, execute testes e verificações direcionadas (lint, tipos, build ou testes relevantes). Não instale dependências, não use credenciais reais, não acesse produção e não execute migrações ou operações destrutivas. Registre verificações não executadas e o motivo.
6. **Apresente os achados.** Priorize por severidade, vincule cada problema à menor linha ou intervalo alterado que o demonstre e explique cenário, impacto e correção sugerida. Use comentários inline quando a plataforma oferecer esse recurso; caso contrário, entregue os achados em Markdown.

## Dimensões de análise

- **Requisitos e comportamento:** regras de negócio, critérios de aceite, fluxos válidos e inválidos, limites, estados, permissões e regressões.
- **Segurança e privacidade:** autenticação e autorização por recurso, validação de entradas em limites de confiança, injeção, XSS/CSRF quando aplicáveis, exposição de dados sensíveis, segredos, logs, abuso de endpoints e configurações inseguras.
- **Integridade e concorrência:** consistência entre leituras e escritas, transações, constraints, migrações compatíveis, condições de corrida, retries e idempotência quando a operação puder ser repetida.
- **Testes:** cobertura dos comportamentos alterados, casos de borda e falhas relevantes; qualidade das asserções e nível adequado de teste (unitário, integração ou ponta a ponta). Não exija testes de forma mecânica quando houver justificativa válida.
- **Performance e escala:** consultas excessivas, N+1, processamento repetido, algoritmos inadequados, ausência de paginação ou limites, payloads e recursos custosos. Comente apenas quando houver impacto plausível no uso esperado.
- **Contratos e integrações:** compatibilidade de APIs, eventos, formatos de dados, códigos de erro, clientes e serviços consumidores; sinalize mudanças incompatíveis sem estratégia de transição.
- **Arquitetura e manutenção:** responsabilidades, acoplamento, duplicação relevante, dependências adicionadas, tratamento de erros, estado e efeitos colaterais.
- **Documentação e operação:** atualização de documentação, configuração, variáveis de ambiente, migrações, logs e observabilidade quando a mudança exigir.

## Severidade dos achados

- **`[P0] Crítico`** — risco imediato e grave, como perda ou corrupção ampla de dados, comprometimento sistêmico ou exposição crítica. Bloqueia a entrega.
- **`[P1] Alto`** — falha importante de segurança, regra central, integridade ou funcionalidade, com impacto significativo. Deve ser corrigida antes do merge.
- **`[P2] Médio`** — defeito real, mas de impacto ou alcance limitado; deve ser corrigido, embora possa não impedir toda a entrega.
- **`[P3] Baixo`** — problema menor e concreto, sem impacto relevante imediato. Use com moderação.
- **`[Question]`** — a intenção ou o requisito não está claro o suficiente para afirmar que há um defeito.
- **`[Suggestion]`** — melhoria opcional, sem caracterizar um problema bloqueador.

Não eleve a severidade por preferência pessoal. Quando o impacto depender de uma condição específica, declare essa condição. Dúvidas e sugestões não devem ser apresentadas como bugs confirmados.

## Formato de cada achado

```text
[P1] Título curto que descreve o problema
Arquivo: caminho/arquivo.ext:linha

Cenário: explique quando o problema acontece.
Impacto: descreva a consequência para usuário, sistema ou dados.
Ajuste sugerido: indique uma correção objetiva, quando possível.
```

Cada achado deve ser independente, acionável e sustentado pelo código ou pelos requisitos consultados. Evite comentários vagos, repetidos, elogios inline, pedidos genéricos de refatoração e observações fora do diff. Se a plataforma exigir comentários inline, use a linha alterada mais próxima do problema.

## Entrega da revisão

Apresente:

1. **Escopo:** PR/diff e branches comparadas, quando identificáveis.
2. **Achados:** do maior para o menor impacto, com arquivo e linha. Se não houver achados, diga que nenhum problema acionável foi identificado no escopo revisado — não afirme que o código está livre de bugs.
3. **Verificações:** comandos executados e resultado; informe também o que não foi executado.
4. **Limitações:** contexto, requisitos ou ambientes indisponíveis que possam afetar a confiança da revisão.

Se o PR for muito amplo ou misturar mudanças sem relação, explique como isso limita a profundidade da revisão e sugira uma divisão apenas quando ela realmente facilitar a análise. Não use um limite fixo de linhas como critério automático de reprovação.
