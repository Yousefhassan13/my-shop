import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { CartItem, ShippingInfo } from '../../data/products.js';
import { formatPrice } from '../../utils/formatPrice.js';

const checkoutSchema = z.object({
  fullName: z.string().min(2, 'Full name is required'),
  shippingAddress: z.string().min(5, 'Please enter a full address'),
  phoneNumber: z
    .string()
    .regex(/^[0-9+\s-]{8,15}$/, 'Please enter a valid phone number'),
});

interface CheckoutProps {
  cartItems: CartItem[];
  onPlaceOrder: (shipping: ShippingInfo) => void;
}

type CheckoutFormData = z.infer<typeof checkoutSchema>;

const inputClass =
  'w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10';
const labelClass = 'mb-1 block text-sm font-medium text-gray-700';
const errorClass = 'mt-1 text-sm text-red-600';

export default function Checkout({ cartItems, onPlaceOrder }: CheckoutProps) {
  // hooks
  const [orderConfirmed, setOrderConfirmed] = useState(false);
  const [confirmedName, setConfirmedName] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutSchema),
  });

  // calc total
  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  function onSubmit(data: CheckoutFormData) {
    setConfirmedName(data.fullName);
    onPlaceOrder(data);
    setOrderConfirmed(true);
  }

  if (cartItems.length === 0 && !orderConfirmed) {
    return (
      <div className="mx-auto mt-16 max-w-md rounded-3xl border border-dashed border-gray-200 bg-white px-6 py-16 text-center">
        <h1 className="text-xl font-bold text-gray-900">Nothing to checkout</h1>
        <p className="mt-1 text-sm text-gray-500">Your cart is empty.</p>
        <Link
          to="/"
          className="mt-6 inline-block rounded-xl bg-gray-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-gray-800"
        >
          Continue shopping
        </Link>
      </div>
    );
  }

  if (orderConfirmed) {
    return (
      <div className="mx-auto mt-16 max-w-md rounded-3xl border border-gray-100 bg-white px-6 py-12 text-center shadow-sm">
        <p className="text-5xl">🎉</p>
        <h1 className="mt-4 text-2xl font-bold text-gray-900">
          Order Confirmed!
        </h1>
        <p className="mt-2 text-sm text-gray-500">
          Thank you, {confirmedName}. Your order will be delivered soon.
        </p>
        <Link
          to="/"
          className="mt-6 inline-block rounded-xl bg-gray-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-gray-800 active:scale-[0.98]"
        >
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <h1 className="mb-6 text-2xl font-bold text-gray-900">Checkout</h1>

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="grid gap-6 lg:grid-cols-5"
      >
        {/* Shipping */}
        <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm lg:col-span-3">
          <h2 className="mb-4 text-lg font-bold text-gray-900">
            Shipping Information
          </h2>
          <div className="space-y-4">
            <div>
              <label htmlFor="fullName" className={labelClass}>
                Full Name
              </label>
              <input
                id="fullName"
                type="text"
                autoComplete="name"
                {...register('fullName')}
                className={inputClass}
              />
              {errors.fullName && (
                <p className={errorClass}>{errors.fullName.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="shippingAddress" className={labelClass}>
                Shipping Address
              </label>
              <input
                id="shippingAddress"
                type="text"
                autoComplete="street-address"
                {...register('shippingAddress')}
                className={inputClass}
              />
              {errors.shippingAddress && (
                <p className={errorClass}>{errors.shippingAddress.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="phoneNumber" className={labelClass}>
                Phone Number
              </label>
              <input
                id="phoneNumber"
                type="tel"
                autoComplete="tel"
                {...register('phoneNumber')}
                className={inputClass}
              />
              {errors.phoneNumber && (
                <p className={errorClass}>{errors.phoneNumber.message}</p>
              )}
            </div>
          </div>
        </section>

        {/* Order Summary */}
        <aside className="h-fit rounded-2xl border border-gray-100 bg-white p-6 shadow-sm lg:sticky lg:top-24 lg:col-span-2">
          <h2 className="mb-4 text-lg font-bold text-gray-900">
            Order Summary
          </h2>
          <ul className="space-y-3 text-sm">
            {cartItems.map((item) => (
              <li className="flex justify-between gap-2" key={item.id}>
                <span className="truncate text-gray-700">
                  {item.name} × {item.quantity}
                </span>
                <span className="shrink-0 font-medium text-gray-900">
                  {formatPrice(item.quantity * item.price)}
                </span>
              </li>
            ))}
          </ul>
          <hr className="my-4 border-gray-100" />
          <div className="mb-6 flex items-center justify-between">
            <span className="font-medium text-gray-900">Total</span>
            <span className="text-xl font-bold text-gray-900">
              {formatPrice(total)}
            </span>
          </div>
          <button
            type="submit"
            className="w-full rounded-xl bg-gray-900 py-3 text-sm font-semibold text-white transition hover:bg-gray-800 active:scale-[0.98]"
          >
            Confirm Order
          </button>
        </aside>
      </form>
    </div>
  );
}
