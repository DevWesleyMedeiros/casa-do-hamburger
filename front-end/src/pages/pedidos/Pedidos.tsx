import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import { useRef, useState } from 'react';
import { toast } from 'sonner';

import { CardPedidos } from '../../components/cardPedidos/CardPedidos';
import { queryKeys } from '../../constant/queryKeys.js';
import { useMe } from '../../hook/useMe';
import { orderSeriviceApi } from '../../shared/services/api/orders/ordersServiceApi';
import { getItemSelectedClass } from '../../shared/utils/Utils';
import type { Order, OrderStatus } from '../../types/Order';
import { Seo } from '../../shared/components/SEO';
import { sessionRequests } from '../../shared/services/sessionRequests';

const FILTER_ITEMS = ['Pendentes', 'Preparando', 'Pronto', 'Cancelados', 'Entregue'] as const;

type FilterItem = (typeof FILTER_ITEMS)[number];
type OrderMutationContext = {
  generation: number;
  ordersKey: ReturnType<typeof queryKeys.ordersFor>;
};

const FILTER_STATUS_MAP: Record<FilterItem, OrderStatus | null> = {
  Pendentes: 'PENDING',
  Preparando: 'PREPARING',
  Pronto: 'READY',
  Cancelados: 'CANCELLED',
  Entregue: 'DELIVERED',
};

export const Pedidos = () => {
  const [selectedItemClass, setSelectedItemClass] = useState<FilterItem>('Pendentes');

  const queryClient = useQueryClient();

  const { data: user } = useMe();
  const isAdmin = user?.admin ?? false;
  const generation = sessionRequests.generation();
  const mutationLock = useRef(false);

  const beginMutation = (variables: { generation: number }): OrderMutationContext => {
    sessionRequests.assertCurrent(variables.generation);
    return { generation: variables.generation, ordersKey: queryKeys.ordersFor(user?.id, isAdmin) };
  };

  const settleMutation = async (
    _data: unknown,
    _error: unknown,
    _variables: unknown,
    context?: OrderMutationContext,
  ) => {
    try {
      if (context?.generation !== sessionRequests.generation()) return;
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: queryKeys.orders }),
        queryClient.invalidateQueries({ queryKey: queryKeys.analytics }),
        queryClient.invalidateQueries({ queryKey: queryKeys.audit }),
      ]);
    } finally {
      mutationLock.current = false;
    }
  };

  const showMutationError = (
    error: unknown,
    _variables: unknown,
    context?: OrderMutationContext,
  ) => {
    if (context?.generation !== sessionRequests.generation()) return;
    const status = axios.isAxiosError(error) ? error.response?.status : undefined;
    const messages: Record<number, string> = {
      401: 'Sessão expirada. Faça login novamente.',
      403: 'Você não tem permissão para alterar este pedido.',
      404: 'Pedido não encontrado. Atualize a listagem.',
      409: 'Pedido alterado por outra requisição. A listagem será atualizada.',
      422: 'Esta transição não é permitida para o estado atual do pedido.',
    };
    toast.error(
      (status && messages[status]) || 'Não foi possível alterar o pedido. Tente novamente.',
    );
  };

  const {
    data: orders = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: queryKeys.ordersFor(user?.id, isAdmin),
    queryFn: ({ signal }) => orderSeriviceApi.getMyOrders(signal),
    enabled: Boolean(user),
  });

  // mutation para atualizar status do order
  const statusMutation = useMutation({
    onMutate: beginMutation,
    mutationFn: ({
      orderId,
      status,
      generation: requestGeneration,
    }: {
      orderId: string;
      status: OrderStatus;
      generation: number;
    }) => {
      sessionRequests.assertCurrent(requestGeneration);
      return orderSeriviceApi.updateOrderStatus(orderId, status);
    },

    onSuccess: (updatedOrder, _variables, context) => {
      if (context?.generation !== sessionRequests.generation()) return;
      queryClient.setQueryData(context.ordersKey, (currentOrders: Order[] = []) => {
        return currentOrders.map((order) => (order.id === updatedOrder.id ? updatedOrder : order));
      });

      toast.success('Status atualizado com sucesso');
    },

    onError: showMutationError,
    onSettled: settleMutation,
  });

  // mutation para cancelar order
  const cancelMutation = useMutation({
    onMutate: beginMutation,
    mutationFn: ({
      orderId,
      generation: requestGeneration,
    }: {
      orderId: string;
      generation: number;
    }) => {
      sessionRequests.assertCurrent(requestGeneration);
      return orderSeriviceApi.cancelOrder(orderId);
    },

    onSuccess: (cancelledOrder, _variables, context) => {
      if (context?.generation !== sessionRequests.generation()) return;
      queryClient.setQueryData(context.ordersKey, (currentOrders: Order[] = []) => {
        return currentOrders.map((order) =>
          order.id === cancelledOrder.id ? cancelledOrder : order,
        );
      });

      toast.success('Pedido cancelado com sucesso');
    },

    onError: showMutationError,
    onSettled: settleMutation,
  });

  const filteredOrders = orders.filter((order) => {
    const selectedStatus = FILTER_STATUS_MAP[selectedItemClass];

    if (!selectedStatus) {
      return true;
    }

    return order.status === selectedStatus;
  });

  const handleStatusChange = (orderId: string, status: OrderStatus) => {
    if (mutationLock.current || statusMutation.isPending || cancelMutation.isPending) return;
    mutationLock.current = true;
    if (status === 'CANCELLED') {
      cancelMutation.mutate({ orderId, generation });
      return;
    }

    statusMutation.mutate({
      orderId,
      status,
      generation,
    });
  };

  if (isLoading) {
    return <div className="flex items-center justify-center">Carregando...</div>;
  }

  if (isError) {
    return <div className="flex items-center justify-center">Erro ao carregar pedidos.</div>;
  }

  return (
    <>
      <Seo
        title="Página de pedidos"
        description="Visualize seus pedidos e gerencie suas ordens na Casa do Hamburguer"
        canonicalPath="/pedidos"
        noIndex
      />

      <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-3 text-white md:px-6">
        <div className="my-1 mb-3 flex flex-wrap gap-2 md:my-3">
          {FILTER_ITEMS.map((item) => (
            <button
              key={item}
              type="button"
              className={getItemSelectedClass(item, selectedItemClass)}
              aria-pressed={item === selectedItemClass}
              onClick={() => setSelectedItemClass(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
          {filteredOrders.length === 0 ? (
            <div className="flex items-center justify-center">Nenhum pedido encontrado.</div>
          ) : (
            filteredOrders.map((order) => (
              <CardPedidos
                key={order.id}
                order={order}
                isAdmin={isAdmin}
                isUpdating={statusMutation.isPending || cancelMutation.isPending}
                onStatusChange={handleStatusChange}
              />
            ))
          )}
        </div>
      </div>
    </>
  );
};
