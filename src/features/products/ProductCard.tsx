import { Link } from 'react-router-dom';
import type { Product } from '../../data/products.js';
import { formatPrice } from '../../utils/formatPrice.js';
import { useCart } from '../cart/useCart.js';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({
  product,
}: ProductCardProps) {
  const { addToCart } = useCart();

  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      <Link to={`/product/${product.id}`} className="flex-1 no-underline">
        <div className="aspect-square overflow-hidden bg-gray-100">
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        </div>
        <div className="p-4">
          <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
            {product.category}
          </p>
          <h3 className="mt-1 line-clamp-1 text-base font-semibold text-gray-900">
            {product.name}
          </h3>
          <p className="mt-2 text-lg font-bold text-gray-900">
            {formatPrice(product.price)}
          </p>
        </div>
      </Link>
      <div className="px-4 pb-4">
        <button
          onClick={() => addToCart(product)}
          className="w-full rounded-xl bg-gray-900 py-2.5 text-sm font-medium text-white transition hover:bg-gray-800 active:scale-[0.98]"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
