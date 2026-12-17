import { useProducts } from './hooks/useProducts.js';
import Home from './pages/Home.js';
import { useState, useEffect, useMemo } from 'react';
import Header from './components/Header.js';
import ProductDetail from './features/products/ProductDetail.js';
import Signup from './features/auth/Signup.js';
import Login from './features/auth/Login.js';
import Checkout from './features/checkout/Checkout.js';
import ProtectedRoute from './components/ProtectedRoute.js';
import NotFound from './pages/NotFound.js';
import type { ShippingInfo, Order } from './data/products.js';
import Orders from './features/orders/Orders.js';
import { readStorage, writeStorage } from './utils/storage.js';
import {
  OrdersSchema,
  ReviewsSchema,
  UserSchema,
} from './utils/schemas.js';
// React Router DOM
import { Route, Routes } from 'react-router-dom';

// import TypeScript interfaces
import type { Product, User, Review } from './data/products.js';
import { useCart } from './features/cart/useCart.js';
import Cart from './features/cart/Cart.js';

function App() {
  // state
  const { cartItems: cart, total: cartTotal, clearCart } = useCart();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [reviews, setReviews] = useState<Record<number, Review[]>>(() =>
    readStorage('reviews', {}, ReviewsSchema)
  );

  const { data: products = [], isPending, isError, refetch } = useProducts();

  const [selectOrder, setSelectOrder] = useState('');
  const [currentUser, setCurrentUser] = useState<User | null>(() =>
    readStorage('currentUser', null, UserSchema.nullable())
  );
  const categories = ['all', ...new Set(products.map((p) => p.category))];

  //Order
  const [orders, setOrders] = useState<Order[]>(() =>
    readStorage('orders', [], OrdersSchema)
  );

  useEffect(() => {
    writeStorage('orders', orders, OrdersSchema);
  }, [orders]);

  useEffect(() => {
    writeStorage(
      'currentUser',
      currentUser,
      UserSchema.nullable()
    );
  }, [currentUser]);

  useEffect(() => {
    writeStorage('reviews', reviews, ReviewsSchema);
  }, [reviews]);

  // Filter and Sort Products
  const visibleProducts = useMemo(() => {
    const filtered = products.filter((product) => {
      const matchesCategory =
        product.category === selectedCategory || selectedCategory === 'all';

      const matchesSearchTerm = product.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

      return matchesCategory && matchesSearchTerm;
    });
    if (selectOrder === 'lowToHigh')
      return [...filtered].sort((a, b) => a.price - b.price);
    if (selectOrder === 'highToLow')
      return [...filtered].sort((a, b) => b.price - a.price);
    return filtered;
  }, [products, selectedCategory, searchTerm, selectOrder]);

  // Add Reviews

  function addReview(productId: Product['id'], review: Review) {
    setReviews((prev) => ({
      ...prev,
      [productId]: [...(prev[productId] ?? []), review],
    }));
  }

  // login user
  function loginUser(user: User) {
    setCurrentUser(user);
  }
  // logout user
  function logout() {
    setCurrentUser(null);
  }

  function placeOrder(shipping: ShippingInfo) {
    if (!currentUser) return;
    const order: Order = {
      id: crypto.randomUUID(),
      userEmail: currentUser.email,
      items: cart,
      total: cartTotal,
      shipping,
      createdAt: new Date().toISOString(),
      status: 'pending',
    };
    setOrders((prev) => [order, ...prev]);
    clearCart();
  }
  return (
    <>
      <Header
        currentUser={currentUser}
        onLogout={logout}
      />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Home
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                selectOrder={selectOrder}
                setSelectOrder={setSelectOrder}
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
                filteredProducts={visibleProducts}
                categories={categories}
                isPending={isPending}
                isError={isError}
                onRetry={refetch}
              />
            </>
          }
        />

        <Route
          path="/product/:id"
          element={
            <ProductDetail
              reviews={reviews}
              currentUser={currentUser}
              onAddReview={addReview}
            />
          }
        />
        <Route
          path="/cart"
          element={<Cart />}
        />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login onLogin={loginUser} />} />
        <Route
          path="/checkout"
          element={
            <ProtectedRoute currentUser={currentUser}>
              <Checkout onPlaceOrder={placeOrder} />
            </ProtectedRoute>
          }
        />
        <Route
          path="/orders"
          element={
            <ProtectedRoute currentUser={currentUser}>
              <Orders orders={orders} currentUser={currentUser} />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
      {/*cart component */}
    </>
  );
}

export default App;
