import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../lib/api';
import type { AuthResponse, User } from '../types';

interface AuthContextValue {
  user: User | null;
  token: string | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (data: Record<string, unknown>) => Promise<void>;
  logout: () => void;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const storedToken = localStorage.getItem('annapurnai_token');
    const storedUser = localStorage.getItem('annapurnai_user');
    if (storedToken && storedUser) {
      setToken(storedToken);
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const handleAuth = (data: AuthResponse) => {
    setUser(data.user);
    setToken(data.token);
    localStorage.setItem('annapurnai_token', data.token);
    localStorage.setItem('annapurnai_user', JSON.stringify(data.user));
  };

  const login = async (email: string, password: string) => {
    const { data } = await api.post<AuthResponse>('/auth/login', { email, password });
    handleAuth(data);
    navigate('/dashboard');
  };

  const signup = async (payload: Record<string, unknown>) => {
    const { data } = await api.post<AuthResponse>('/auth/signup', payload);
    handleAuth(data);
    navigate('/profile/setup');
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('annapurnai_token');
    localStorage.removeItem('annapurnai_user');
    navigate('/login');
  };

  const refreshProfile = async () => {
    if (!token) return;
    const { data } = await api.get<{ profile: User['profile']; user: User }>('/profile');
    setUser(data.user);
    localStorage.setItem('annapurnai_user', JSON.stringify(data.user));
  };

  const value = useMemo(
    () => ({
      user,
      token,
      loading,
      login,
      signup,
      logout,
      refreshProfile,
    }),
    [user, token, loading],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = (): AuthContextValue => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return ctx;
};
