import type { ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import type { User } from '../data/products.js';

interface ProtectedRouteProps {
  currentUser: User | null;
  children: ReactNode;
}

export default function ProtectedRoute({
  currentUser,
  children,
}: ProtectedRouteProps) {
  const location = useLocation();

  if (!currentUser) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }

  return <>{children}</>;
}
