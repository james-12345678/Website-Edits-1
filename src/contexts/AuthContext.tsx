import React, { createContext, useContext, useState, useEffect } from 'react';

interface User {
  id: string;
  email: string;
  name: string;
  completedAutobiography?: boolean;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  clearAuthCache: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: React.ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  // Initialize user state immediately from localStorage to avoid loading flicker
  const [user, setUser] = useState<User | null>(() => {
    try {
      const storedUser = localStorage.getItem("user");
      return storedUser ? JSON.parse(storedUser) : null;
    } catch (error) {
      localStorage.removeItem("user");
      return null;
    }
  });
  const [isLoading, setIsLoading] = useState(false);

  const login = async (email: string, password: string): Promise<boolean> => {
    console.log('AuthContext.login called with:', { email, password: '***' });
    setIsLoading(true);

    try {
      // Minimal delay for UI feedback
      await new Promise(resolve => setTimeout(resolve, 100));

      const userData: User = {
        id: Math.random().toString(36).substr(2, 9),
        email,
        name: "James Mbithi",
        completedAutobiography: true,
      };

      console.log('AuthContext.login: Setting user data:', userData);
      localStorage.setItem("user", JSON.stringify(userData));
      setUser(userData);
      setIsLoading(false);
      console.log('AuthContext.login: Success');
      return true;
    } catch (error) {
      console.error('AuthContext.login: Error:', error);
      setIsLoading(false);
      return false;
    }
  };

  const signup = async (name: string, email: string, password: string): Promise<boolean> => {
    console.log('AuthContext.signup called with:', { name, email, password: '***' });
    setIsLoading(true);

    try {
      // Minimal delay for UI feedback
      await new Promise(resolve => setTimeout(resolve, 100));

      const userData: User = {
        id: Math.random().toString(36).substr(2, 9),
        email,
        name,
        completedAutobiography: true,
      };

      console.log('AuthContext.signup: Setting user data:', userData);
      localStorage.setItem("user", JSON.stringify(userData));
      setUser(userData);
      setIsLoading(false);
      console.log('AuthContext.signup: Success');
      return true;
    } catch (error) {
      console.error('AuthContext.signup: Error:', error);
      setIsLoading(false);
      return false;
    }
  };

  const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("biometric_registered");
    setUser(null);
  };

  // Clear all cached authentication data
  const clearAuthCache = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("biometric_registered");
    sessionStorage.clear();
    setUser(null);
  };

  const authValue: AuthContextType = {
    user,
    login,
    signup,
    logout,
    clearAuthCache,
    isLoading,
  };

  return (
    <AuthContext.Provider value={authValue}>
      {children}
    </AuthContext.Provider>
  );
};
