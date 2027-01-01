# Padrões e exemplos de testes

## Lógica isolada

Use entradas pequenas e resultados explícitos. Cubra limites quando alterarem o resultado.

```ts
import { expect, it } from 'vitest';
import { calculateTotal } from './calculateTotal';

it('soma o valor dos itens pela quantidade', () => {
  const items = [{ priceInCents: 500, quantity: 2 }];
  expect(calculateTotal(items)).toBe(1000);
});
```

Adapte nomes e contratos ao código real. Para muitos casos equivalentes, considere
testes parametrizados. Evite compartilhar objetos mutáveis entre cenários.

## Componentes React

Com React Testing Library e user-event configurados, consulte elementos como o usuário
os encontra. O exemplo pressupõe um botão acessível e uma função onSave.

```tsx
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it, vi } from 'vitest';
import { SaveButton } from './SaveButton';

it('solicita salvamento ao clicar', async () => {
  const onSave = vi.fn();
  const user = userEvent.setup();
  render(<SaveButton onSave={onSave} />);
  await user.click(screen.getByRole('button', { name: /salvar/i }));
  expect(onSave).toHaveBeenCalledOnce();
});
```

Configure os matchers de jest-dom quando necessários. Para conteúdo assíncrono,
use findBy ou waitFor com uma condição observável.

## Substitutos e rede

Substitua uma fronteira externa quando controlar sua resposta for necessário.
Verifique chamadas apenas quando a interação fizer parte do comportamento relevante.

```ts
import { vi } from 'vitest';

const loadItems = vi.fn().mockResolvedValue([{ id: 'item-1', name: 'Combo' }]);
// Injete loadItems no módulo sob teste e verifique o resultado observável.
```

Com MSW, configure handlers específicos e restaure overrides após cada teste.
No Node, o ciclo usual usa server.listen(), server.resetHandlers() e server.close().
Escolha respostas de sucesso e falha coerentes com o contrato HTTP.

## Integração e dados

Com Supertest, importe a aplicação HTTP sem iniciar um servidor de produção.
Verifique status e corpo conforme o contrato. Se a persistência fizer parte do
cenário, use ambiente descartável comprovado e dados exclusivos da execução.
Não presuma que uma transação aberta em uma conexão abranja consultas realizadas
em outras conexões. Prefira fixtures com limpeza limitada aos dados criados.

Factories podem aceitar sobrescritas para tornar o cenário explícito. Use relógio
ou gerador determinístico quando datas e valores aleatórios afetarem o resultado.

