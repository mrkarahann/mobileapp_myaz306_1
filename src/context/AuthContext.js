import React, { createContext, useState, useContext } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children, onLogout }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const login = async (email, password) => {
    setIsLoading(true);
    setError(null);
    try {
      await new Promise((r) => setTimeout(r, 800));
      const e = (email || 'kullanici@ornek.com').trim();
      setUser({
        email: e,
        name: e.split('@')[0] || 'Kullanıcı',
      });
      return true;
    } catch (e) {
      setError(e.message || 'Giriş başarısız');
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (email, password) => {
    setIsLoading(true);
    setError(null);
    try {
      await new Promise((r) => setTimeout(r, 800));
      const e = (email || 'yeni@ornek.com').trim();
      setUser({ email: e, name: e.split('@')[0] || 'Yeni Kullanıcı' });
      return true;
    } catch (e) {
      setError(e.message || 'Kayıt başarısız');
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    setError(null);
    onLogout?.();
  };

  const updateProfile = (name, email) => {
    if (user) {
      setUser((prev) => ({ ...prev, name: name ?? prev.name, email: email ?? prev.email }));
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        error,
        login,
        register,
        logout,
        updateProfile,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
