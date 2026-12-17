import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import { Link } from 'react-router-dom';
import type { Product, CartItem } from '../../data/products.js';
import { formatPrice } from '../../utils/formatPrice.js';
interface CartProps {
  cartItems: CartItem[];
  onRemove: (productId: Product['id']) => void;
  onUpdateQuantity: (productId: Product['id'], amount: number) => void;
}

export default function Cart({
  cartItems,
  onRemove,
  onUpdateQuantity,
}: CartProps) {
  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (cartItems.length === 0) {
    return (
      <div className="mx-auto mt-16 max-w-md rounded-3xl border border-dashed border-gray-200 bg-white px-6 py-16 text-center">
        <p className="text-5xl">🛒</p>
        <h1 className="mt-4 text-xl font-bold text-gray-900">
          Your cart is empty
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Looks like you haven&apos;t added anything yet.
        </p>
        <Link
          to="/"
          className="mt-6 inline-block rounded-xl bg-gray-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-gray-800 active:scale-[0.98]"
        >
          Continue shopping
        </Link>
      </div>
    );
  }
  const itemsCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <h1 className="mb-6 text-2xl font-bold text-gray-900">
        Your Cart{' '}
        <span className="text-base font-medium text-gray-400">
          ({itemsCount} items)
        </span>
      </h1>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Items */}
        <ul className="space-y-4 lg:col-span-2">
          {cartItems.map((item) => (
            <li
              key={item.id}
              className="flex gap-4 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm"
            >
              <img
                src={item.image}
                alt={item.name}
                className="h-24 w-24 shrink-0 rounded-xl bg-gray-100 object-cover"
              />

              <div className="flex min-w-0 flex-1 flex-col justify-between">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <h3 className="truncate font-semibold text-gray-900">
                      {item.name}
                    </h3>
                    <p className="mt-0.5 text-sm text-gray-500">
                      {formatPrice(item.price)} each
                    </p>
                  </div>
                  <button
                    onClick={() => onRemove(item.id)}
                    aria-label={`Remove ${item.name} from cart`}
                    className="rounded-full p-1.5 text-gray-400 transition hover:bg-red-50 hover:text-red-600"
                  >
                    <DeleteIcon fontSize="small" />
                  </button>
                </div>

                <div className="mt-3 flex items-center justify-between">
                  <div className="flex items-center rounded-full bg-gray-100 p-1">
                    <button
                      onClick={() => onUpdateQuantity(item.id, -1)}
                      aria-label={`Decrease quantity of ${item.name}`}
                      className="flex h-7 w-7 items-center justify-center rounded-full text-gray-600 transition hover:bg-white"
                    >
                      <RemoveIcon fontSize="small" />
                    </button>
                    <span className="w-8 text-center text-sm font-medium">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => onUpdateQuantity(item.id, 1)}
                      aria-label={`Increase quantity of ${item.name}`}
                      className="flex h-7 w-7 items-center justify-center rounded-full text-gray-600 transition hover:bg-white"
                    >
                      <AddIcon fontSize="small" />
                    </button>
                  </div>
                  <p className="font-semibold text-gray-900">
                    {formatPrice(item.price * item.quantity)}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ul>

        {/* Order Summary */}
        <aside className="h-fit rounded-2xl border border-gray-100 bg-white p-6 shadow-sm lg:sticky lg:top-24">
          <h2 className="text-lg font-bold text-gray-900">Order Summary</h2>
          <div className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between text-gray-600">
              <span>Subtotal</span>
              <span>{formatPrice(total)}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Shipping</span>
              <span>Calculated at checkout</span>
            </div>
          </div>
          <hr className="my-4 border-gray-100" />
          <div className="flex items-center justify-between">
            <span className="font-medium text-gray-900">Total</span>
            <span className="text-xl font-bold text-gray-900">
              {formatPrice(total)}
            </span>
          </div>
          <Link
            to="/checkout"
            className="mt-6 block w-full rounded-xl bg-gray-900 py-3 text-center text-sm font-semibold text-white transition hover:bg-gray-800 active:scale-[0.98]"
          >
            Proceed to Checkout
          </Link>
          <Link
            to="/"
            className="mt-3 block text-center text-sm text-gray-500 hover:text-gray-900"
          >
            Continue shopping
          </Link>
        </aside>
      </div>
    </div>
  );
}
