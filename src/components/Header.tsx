import { useState, useEffect, useRef } from 'react';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import LogoutIcon from '@mui/icons-material/Logout';
import { Link } from 'react-router-dom';
import type { User } from '../data/products.js';
import { useCart } from '../features/cart/useCart.js';

interface HeaderProps {
  currentUser: User | null;
  onLogout: () => void;
}

export default function Header({
  currentUser,
  onLogout,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const { itemCount } = useCart();

  // اقفل القايمة لو دوست بره أو ضغطت Escape
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    }
    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setMenuOpen(false);
    }
    document.addEventListener('mousedown', handleClick);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleClick);
      document.removeEventListener('keydown', handleKey);
    };
  }, []);
  return (
    <header className="sticky top-0 z-50 border-b border-gray-200/60 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        {/* Logo */}
        <Link
          to="/"
          className="text-xl font-bold tracking-tight text-gray-900 no-underline"
        >
          My<span className="text-blue-600">Shop</span>
        </Link>

        {/* Right side: cart + user / auth buttons */}
        <div className="flex items-center gap-4">
          {/* Cart */}
          <Link
            to="/cart"
            aria-label="Cart"
            className="relative rounded-full p-2 text-gray-700 transition hover:bg-gray-100"
          >
            <ShoppingCartIcon />
            {itemCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-blue-600 px-1 text-xs font-semibold text-white">
                {itemCount}
              </span>
            )}
          </Link>
          {currentUser ? (
            <div className="relative" ref={menuRef}>
              <button
                onClick={() => setMenuOpen((open) => !open)}
                aria-label="User menu"
                aria-expanded={menuOpen}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-linear-to-br from-blue-500 to-cyan-500 text-sm font-bold text-white shadow-sm ring-2 ring-white transition hover:shadow-md focus:outline-none focus-visible:ring-4 focus-visible:ring-blue-500/30"
              >
                {currentUser.name.charAt(0).toUpperCase()}
              </button>

              {menuOpen && (
                <div className="absolute right-0 mt-2 w-60 overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-xl">
                  <div className="border-b border-gray-100 px-4 py-3">
                    <p className="truncate text-sm font-semibold text-gray-900">
                      {currentUser.name}
                    </p>
                    <p className="truncate text-xs text-gray-500">
                      {currentUser.email}
                    </p>
                  </div>
                  <Link
                    to="/orders"
                    onClick={() => setMenuOpen(false)}
                    className="block px-4 py-3 text-sm text-gray-700 transition hover:bg-gray-50"
                  >
                    My Orders
                  </Link>
                  <button
                    onClick={() => {
                      setMenuOpen(false);
                      onLogout();
                    }}
                    className="flex w-full items-center gap-2 px-4 py-3 text-sm text-red-600 transition hover:bg-red-50"
                  >
                    <LogoutIcon fontSize="small" />
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                to="/login"
                className="rounded-full border border-gray-300 px-4 py-1.5 text-sm font-medium text-gray-700 transition hover:border-gray-900 hover:text-gray-900"
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="rounded-full bg-gray-900 px-4 py-1.5 text-sm font-semibold text-white shadow-sm transition hover:bg-gray-800"
              >
                Sign Up
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
