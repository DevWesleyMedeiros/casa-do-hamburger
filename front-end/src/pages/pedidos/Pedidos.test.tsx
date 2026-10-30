import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { AxiosError } from 'axios';
import type { InternalAxiosRequestConfig } from 'axios';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, expect, it, vi } from 'vitest';
import { toast } from 'sonner';
import { Pedidos } from './Pedidos';
import { api } from '../../shared/services/api/ApiConfig';
import { queryKeys } from '../../constant/queryKeys';
import { sessionRequests } from '../../shared/services/sessionRequests';
import { establishSession } from '../../shared/services/session';
import type { Order } from '../../types/Order';

vi.mock('sonner', () => ({ toast: { success: vi.fn(), error: vi.fn() } }));
const originalAdapter = api.defaults.adapter;
let client: QueryClient;
const order: Order = {
  id: 'order',
  customerName: 'Cliente',
  status: 'PENDING',
  total: 2500,
  items: [],
  payment: null,
  createdAt: '2026-10-30T12:00:00Z',
  updatedAt: '2026-10-30T12:00:00Z',
};
const response = (config: InternalAxiosRequestConfig, data: unknown, status = 200) => ({
  config,
  data,
  status,
  statusText: 'OK',
  headers: {},
});
function setup() {
  client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  client.setQueryData(queryKeys.me, { id: 'admin', name: 'Admin', admin: true });
  return render(
    <QueryClientProvider client={client}>
      <MemoryRouter>
        <Pedidos />
      </MemoryRouter>
    </QueryClientProvider>,
  );
}
afterEach(() => {
  cleanup();
  client?.clear();
  api.defaults.adapter = originalAdapter;
  sessionRequests.cancel();
  vi.clearAllMocks();
});

it('aguarda confirmação, impede mutations simultâneas e sincroniza cards/filtros e reconsulta', async () => {
  let persisted = order;
  let release!: () => void;
  let writes = 0;
  api.defaults.adapter = async (config) => {
    if (config.method === 'patch') {
      writes++;
      await new Promise<void>((resolve) => {
        release = resolve;
      });
      persisted = { ...order, status: 'PREPARING' };
      return response(config, persisted);
    }
    return response(config, [persisted]);
  };
  const view = setup();
  const select = await screen.findByRole('combobox');
  fireEvent.change(select, { target: { value: 'PREPARING' } });
  await waitFor(() => expect(release).toBeDefined());
  expect(select).toBeDisabled();
  expect(select).toHaveValue('PENDING');
  expect(toast.success).not.toHaveBeenCalled();
  fireEvent.change(select, { target: { value: 'CANCELLED' } });
  expect(writes).toBe(1);
  await act(async () => release());
  await screen.findByText('Nenhum pedido encontrado.');
  fireEvent.click(screen.getByRole('button', { name: 'Preparando' }));
  expect(await screen.findByRole('combobox')).toHaveValue('PREPARING');
  expect(toast.success).toHaveBeenCalledWith('Status atualizado com sucesso');
  view.unmount();
  client.clear();
  setup();
  await screen.findByText('Nenhum pedido encontrado.');
  fireEvent.click(screen.getByRole('button', { name: 'Preparando' }));
  expect(await screen.findByRole('combobox')).toHaveValue('PREPARING');
});

it.each([409, 422, 500])(
  'explica erro HTTP %i, sem sucesso falso, e revalida o estado',
  async (status) => {
    let reads = 0;
    api.defaults.adapter = async (config) => {
      if (config.method === 'patch')
        throw new AxiosError(
          'failed',
          'ERR_BAD_RESPONSE',
          config,
          undefined,
          response(config, {}, status),
        );
      reads++;
      return response(config, [order]);
    };
    setup();
    fireEvent.change(await screen.findByRole('combobox'), { target: { value: 'PREPARING' } });
    await waitFor(() => expect(toast.error).toHaveBeenCalled());
    await waitFor(() => expect(reads).toBeGreaterThan(1));
    expect(screen.getByRole('combobox')).toHaveValue('PENDING');
    expect(toast.success).not.toHaveBeenCalled();
  },
);

it('descarta resultado e feedback de mutation anterior ao trocar de sessão', async () => {
  let release!: () => void;
  let switched = false;
  api.defaults.adapter = async (config) => {
    if (config.method === 'patch') {
      await new Promise<void>((resolve) => {
        release = resolve;
      });
      return response(config, { ...order, status: 'PREPARING' });
    }
    return response(config, switched ? [] : [order]);
  };
  setup();
  const previousKey = queryKeys.ordersFor('admin', true);
  fireEvent.change(await screen.findByRole('combobox'), { target: { value: 'PREPARING' } });
  await waitFor(() => expect(release).toBeDefined());
  switched = true;
  await act(async () => {
    await establishSession(client, {
      id: 'other',
      name: 'Outro cliente',
      email: 'other@example.invalid',
      admin: false,
      provider: 'LOCAL',
      avatarUrl: null,
    });
  });
  await screen.findByText('Nenhum pedido encontrado.');
  await act(async () => release());
  expect(client.getQueryData(previousKey)).toBeUndefined();
  expect(toast.success).not.toHaveBeenCalled();
  expect(toast.error).not.toHaveBeenCalled();
  expect(screen.queryByRole('combobox')).not.toBeInTheDocument();
});
