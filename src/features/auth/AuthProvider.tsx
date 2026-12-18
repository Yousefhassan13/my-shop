import { useEffect, useMemo, useState, type ReactNode } from 'react';
import type { User } from '../../data/products.js';
import { UserSchema } from '../../utils/schemas.js';
import { readStorage, writeStorage } from '../../utils/storage.js';
import { AuthContext } from './auth-context.js';

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [currentUser, setCurrentUser] = useState<User | null>(() =>
    readStorage('currentUser', null, UserSchema.nullable())
  );

  useEffect(() => {
    writeStorage('currentUser', currentUser, UserSchema.nullable());
  }, [currentUser]);

  const value = useMemo(
    () => ({
      currentUser,
      loginUser: (user: User) => setCurrentUser(user),
      logout: () => setCurrentUser(null),
    }),
    [currentUser]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
