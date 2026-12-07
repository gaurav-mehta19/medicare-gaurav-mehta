import { useQueryClient } from '@tanstack/react-query';
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { authApi } from '@/api';
import { SESSION_EXPIRED_EVENT, tokenStore } from '@/lib/http';
import type { SessionUser } from '@/types';

type AuthStatus = 'loading' | 'authenticated' | 'anonymous';

type AuthContextValue = {
  user: SessionUser | null;
  status: AuthStatus;
  login: (credentials: { email: string; password: string }) => Promise<SessionUser>;
  register: (details: { name: string; email: string; password: string; phone: string }) => Promise<SessionUser>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const queryClient = useQueryClient();
  const [user, setUser] = useState<SessionUser | null>(null);
  const [status, setStatus] = useState<AuthStatus>(tokenStore.get() ? 'loading' : 'anonymous');

  const clearSession = useCallback(() => {
    tokenStore.clear();
    queryClient.clear();
    setUser(null);
    setStatus('anonymous');
  }, [queryClient]);

  const startSession = useCallback(
    (session: { accessToken: string; user: SessionUser }) => {
      queryClient.clear();
      tokenStore.set(session.accessToken);
      setUser(session.user);
      setStatus('authenticated');
      return session.user;
    },
    [queryClient],
  );

  const refreshUser = useCallback(async () => {
    setUser(await authApi.me());
    setStatus('authenticated');
  }, []);

  useEffect(() => {
    if (!tokenStore.get()) return;
    refreshUser().catch(clearSession);
  }, [refreshUser, clearSession]);

  useEffect(() => {
    window.addEventListener(SESSION_EXPIRED_EVENT, clearSession);
    return () => window.removeEventListener(SESSION_EXPIRED_EVENT, clearSession);
  }, [clearSession]);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      status,
      refreshUser,
      login: async (credentials) => startSession((await authApi.login(credentials)).data),
      register: async (details) => startSession((await authApi.register(details)).data),
      logout: async () => {
        await authApi.logout().catch(() => undefined);
        clearSession();
      },
    }),
    [user, status, refreshUser, startSession, clearSession],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside AuthProvider');
  return context;
};

export const useCurrentUser = () => {
  const { user } = useAuth();
  if (!user) throw new Error('useCurrentUser requires an authenticated user');
  return user;
};
