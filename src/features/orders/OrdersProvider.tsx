import { useEffect, useMemo, useState, type ReactNode } from 'react';
import type { Order } from '../../data/products.js';
import { OrdersSchema } from '../../utils/schemas.js';
import { readStorage, writeStorage } from '../../utils/storage.js';
import { OrdersContext } from './orders-context.js';

interface OrdersProviderProps {
  children: ReactNode;
}

export function OrdersProvider({ children }: OrdersProviderProps) {
  const [orders, setOrders] = useState<Order[]>(() =>
    readStorage('orders', [], OrdersSchema)
  );

  useEffect(() => {
    writeStorage('orders', orders, OrdersSchema);
  }, [orders]);

  const value = useMemo(
    () => ({
      orders,
      addOrder: (order: Order) =>
        setOrders((previousOrders) => [order, ...previousOrders]),
    }),
    [orders]
  );

  return (
    <OrdersContext.Provider value={value}>{children}</OrdersContext.Provider>
  );
}
