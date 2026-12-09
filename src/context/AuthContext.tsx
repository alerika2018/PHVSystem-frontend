import React, { createContext, useContext, useState } from 'react';
import { User, AuthState } from '../types';
import { api } from '../services/api';

interface AuthContextType extends AuthState {
  login: (username: string, password: string) => Promise<boolean>;
  logout: () => void;
  switchProfile?: (profileName: string) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('phv_user');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* fallback */ }
    }
    return null; // Require login page first!
  });

  const [token, setToken] = useState<string | null>(() => {
    return localStorage.getItem('phv_token') || null;
  });

  const [isLoading, setIsLoading] = useState<boolean>(false);

  const login = async (username: string, password: string): Promise<boolean> => {
    setIsLoading(true);
    try {
      // Connect to ServiceStack REST Auth API
      const response = await api.login(username, password);
      if (response.success && response.user) {
        setUser(response.user);
        const userToken = response.token || `jwt-${Date.now()}`;
        setToken(userToken);
        localStorage.setItem('phv_user', JSON.stringify(response.user));
        localStorage.setItem('phv_token', userToken);
        return true;
      }
      return false;
    } catch (err) {
      console.error('[AuthContext] Login error:', err);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('phv_user');
    localStorage.removeItem('phv_token');
  };

  return (
    <AuthContext.Provider value={{
      user,
      token,
      isAuthenticated: !!user,
      isLoading,
      login,
      logout
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
