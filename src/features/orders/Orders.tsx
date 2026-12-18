import { Link } from 'react-router-dom';
import type { User } from '../../data/products.js';
import { formatPrice } from '../../utils/formatPrice.js';
import { useOrders } from './useOrders.js';

interface OrdersProps {
  currentUser: User | null;
}

export default function Orders({ currentUser }: OrdersProps) {
  const { orders } = useOrders();
  const myOrders = orders.filter((o) => o.userEmail === currentUser?.email);

  if (myOrders.length === 0) {
    return (
      <div className="mx-auto mt-16 max-w-md rounded-3xl border border-dashed border-gray-200 bg-white px-6 py-16 text-center">
        <h1 className="text-xl font-bold text-gray-900">No orders yet</h1>
        <p className="mt-1 text-sm text-gray-500">
          When you place an order, it will show up here.
        </p>
        <Link
          to="/"
          className="mt-6 inline-block rounded-xl bg-gray-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-gray-800"
        >
          Start shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <h1 className="mb-6 text-2xl font-bold text-gray-900">My Orders</h1>
      <ul className="space-y-4">
        {myOrders.map((order) => (
          <li
            key={order.id}
            className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
          >
            <div className="flex flex-col gap-4">
              {/* Order Header */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-sm text-gray-500">
                    Order #{order.id.slice(0, 8)}
                  </p>
                  <p className="mt-1 text-sm font-medium text-gray-900">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </p>
                </div>

                <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-medium text-amber-700">
                  {order.status}
                </span>
              </div>

              {/* Order Items */}
              <div className="border-t border-gray-100 pt-4">
                <p className="mb-2 text-sm font-semibold text-gray-700">
                  Products
                </p>

                <ul className="space-y-2">
                  {order.items.map((item) => (
                    <li
                      key={item.id}
                      className="flex items-center justify-between text-sm text-gray-600"
                    >
                      <span>{item.name}</span>
                      <span>× {item.quantity}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Order Total */}
              <div className="flex items-center justify-between border-t border-gray-100 pt-4">
                <span className="text-sm font-semibold text-gray-700">
                  Total
                </span>

                <span className="text-lg font-bold text-gray-900">
                  {formatPrice(order.total)}
                </span>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
