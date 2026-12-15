import ProductCard from '../features/products/ProductCard.js';
import type { Product } from '../data/products.js';
import Spinner from '../components/Spinner.js';
import ErrorMessage from '../components/ErrorMessage.js';
import Hero from '../components/Hero.js';
import ProductCardSkeleton from '../features/products/ProductCardSkeleton.js';
// Matrial Ui
import SearchIcon from '@mui/icons-material/Search';
import CloseIcon from '@mui/icons-material/Close';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
interface HomeProps {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  selectOrder: string;
  setSelectOrder: (order: string) => void;
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  filteredProducts: Product[];
  onAddToCart: (product: Product) => void;
  categories: string[];
  isPending: boolean;
  isError: boolean;
  onRetry: () => void;
}
export default function Home({
  searchTerm,
  setSearchTerm,
  selectOrder,
  setSelectOrder,
  selectedCategory,
  setSelectedCategory,
  filteredProducts,
  onAddToCart,
  categories,
  isPending,
  isError,
  onRetry,
}: HomeProps) {
  return (
    <>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <Hero />
        </div>
        {/* Search, Sort & Categories */}
        <div id="products" className="mb-8 scroll-mt-4 space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row">
            {/* Search */}
            <div className="relative flex-1">
              <SearchIcon className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full rounded-2xl border border-gray-200 bg-white py-3 pl-12 pr-11 text-sm shadow-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-gray-400 transition hover:bg-gray-100 hover:text-gray-600"
                >
                  <CloseIcon fontSize="small" />
                </button>
              )}
            </div>

            {/* Sort */}
            <div className="relative sm:w-56">
              <select
                value={selectOrder}
                onChange={(e) => setSelectOrder(e.target.value)}
                className="w-full appearance-none rounded-2xl border border-gray-200 bg-white py-3 pl-4 pr-10 text-sm shadow-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
              >
                <option value="">Sort by</option>
                <option value="lowToHigh">Price: Low to High</option>
                <option value="highToLow">Price: High to Low</option>
              </select>
              <KeyboardArrowDownIcon className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
            </div>
          </div>

          {/* Categories */}
          <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium capitalize transition ${
                  selectedCategory === category
                    ? 'bg-gray-900 text-white shadow-sm'
                    : 'bg-white text-gray-600 ring-1 ring-gray-200 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Products */}
        {isPending ? (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6 lg:grid-cols-4">
            {Array.from({ length: 8 }, (_, i) => (
              <ProductCardSkeleton key={i} />
            ))}
          </div>
        ) : isError ? (
          <ErrorMessage onRetry={onRetry} />
        ) : filteredProducts.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-gray-200 bg-white py-16 text-center">
            <p className="text-lg font-semibold text-gray-900">
              No products found
            </p>
            <p className="mt-1 text-sm text-gray-500">
              Try a different search or category.
            </p>
          </div>
        ) : (
          <>
            <p className="mb-4 text-sm text-gray-500">
              {filteredProducts.length} products
            </p>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6 lg:grid-cols-4">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={onAddToCart}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </>
  );
}
