import type { CartItem, Order, ShippingInfo } from '../../data/products.js';

interface CreateOrderInput {
  userEmail: string;
  items: CartItem[];
  total: number;
  shipping: ShippingInfo;
  id: string;
  createdAt: string;
}

export function createOrder({
  userEmail,
  items,
  total,
  shipping,
  id,
  createdAt,
}: CreateOrderInput): Order {
  return {
    id,
    userEmail,
    items,
    total,
    shipping,
    createdAt,
    status: 'pending',
  };
}
