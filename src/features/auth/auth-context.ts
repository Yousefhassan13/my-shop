import { createContext } from 'react';
import type { User } from '../../data/products.js';

export interface AuthContextValue {
  currentUser: User | null;
  loginUser: (user: User) => void;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextValue | null>(null);
