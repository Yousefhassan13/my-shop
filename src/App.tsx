import { useProducts } from './hooks/useProducts.js';
import Home from './pages/Home.js';
import { useState, useEffect, useMemo } from 'react';
import Cart from './features/cart/Cart.js';
import Header from './components/Header.js';
import ProductDetail from './features/products/ProductDetail.js';
import Signup from './features/auth/Signup.js';
import Login from './features/auth/Login.js';
import Checkout from './features/checkout/Checkout.js';
import ProtectedRoute from './components/ProtectedRoute.js';
import NotFound from './pages/NotFound.js';
import type { ShippingInfo, Order } from './data/products.js';
import Orders from './features/orders/Orders.js';
// React Router DOM
import { Route, Routes } from 'react-router-dom';

// import TypeScript interfaces
import type { Product, CartItem, User, Review } from './data/products.js';

function App() {
  // state
  const [cart, setCart] = useState<CartItem[]>(() => {
    const savedCart = localStorage.getItem('cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [reviews, setReviews] = useState<Record<number, Review[]>>(() => {
    const saved = localStorage.getItem('reviews');
    return saved ? JSON.parse(saved) : {};
  });

  const { data: products = [], isPending, isError, refetch } = useProducts();

  const [selectOrder, setSelectOrder] = useState('');
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const savedUser = localStorage.getItem('currentUser');
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const categories = ['all', ...new Set(products.map((p) => p.category))];

  //Order
  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('orders');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);
  useEffect(() => {
    localStorage.setItem('reviews', JSON.stringify(reviews));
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

  // Add Item to Cart
  function addToCart(product: Product) {
    const existingItem = cart.find((item) => item.id === product.id);
    if (existingItem) {
      const updatedCard = cart.map((item) => {
        if (item.id === product.id) {
          return { ...item, quantity: item.quantity + 1 };
        }
        return item;
      });

      setCart(updatedCard);
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  }

  // Remove Item from cart

  function removeFromCart(productId: Product['id']) {
    const updatedCart = cart.filter((item) => item.id !== productId);
    setCart(updatedCart);
  }

  // Update Quantity

  function updateQuantity(productId: Product['id'], amount: number) {
    const updatedCart = cart
      .map((item) => {
        if (item.id === productId) {
          const newQuantity = item.quantity + amount;
          if (newQuantity <= 0) {
            return null;
          } else {
            return { ...item, quantity: newQuantity };
          }
        }

        return item;
      })
      .filter((item) => item !== null);

    setCart(updatedCart);
  }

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
      total: cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
      shipping,
      createdAt: new Date().toISOString(),
      status: 'pending',
    };
    setOrders((prev) => [order, ...prev]);
    setCart([]);
  }
  return (
    <>
      <Header
        cartItemCount={cart.reduce((sum, item) => sum + item.quantity, 0)}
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
                onAddToCart={addToCart}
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
              onAddToCart={addToCart}
              onAddReview={addReview}
            />
          }
        />
        <Route
          path="/cart"
          element={
            <Cart
              cartItems={cart}
              onRemove={removeFromCart}
              onUpdateQuantity={updateQuantity}
            />
          }
        />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login onLogin={loginUser} />} />
        <Route
          path="/checkout"
          element={
            <ProtectedRoute currentUser={currentUser}>
              <Checkout cartItems={cart} onPlaceOrder={placeOrder} />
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
