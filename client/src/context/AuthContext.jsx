import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { api } from '../lib/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let alive = true;
    api
      .me()
      .then(({ user: found }) => alive && setUser(found))
      .catch(() => {})
      .finally(() => alive && setReady(true));
    return () => {
      alive = false;
    };
  }, []);

  const login = useCallback(async (payload) => {
    const { user: found } = await api.login(payload);
    setUser(found);
    return found;
  }, []);

  const loginDemo = useCallback(async () => {
    const { user: found } = await api.demoLogin();
    setUser(found);
    return found;
  }, []);

  const signup = useCallback(async (payload) => {
    const { user: found } = await api.signup(payload);
    setUser(found);
    return found;
  }, []);

  const logout = useCallback(async () => {
    await api.logout().catch(() => {});
    setUser(null);
  }, []);

  return <AuthContext.Provider value={{ user, ready, login, loginDemo, signup, logout }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
