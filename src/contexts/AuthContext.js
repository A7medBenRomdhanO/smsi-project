import React, { useState, useContext, createContext, useEffect } from 'react';
import { authAPI } from '../services/api';
import Cookies from 'js-cookie';

// Auth Context with JWT-based security
export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Check authentication status on app load
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const authToken = Cookies.get('authToken');
        if (authToken) {
          const result = await authAPI.verifyToken();
          if (result.success) {
            setCurrentUser(result.user);
            setIsAuthenticated(true);
          } else {
            // Token invalid, clear cookies
            Cookies.remove('authToken');
            Cookies.remove('refreshToken');
          }
        }
      } catch (error) {
        console.error('Auth check failed:', error);
        Cookies.remove('authToken');
        Cookies.remove('refreshToken');
      } finally {
        setIsLoading(false);
      }
    };

    checkAuth();
  }, []);

  const login = async (email, password) => {
    try {
      const result = await authAPI.login(email, password);
      if (result.success) {
        setCurrentUser(result.user);
        setIsAuthenticated(true);
        return { success: true };
      }
      return { success: false, error: result.message };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const logout = async () => {
    try {
      await authAPI.logout();
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      setCurrentUser(null);
      setIsAuthenticated(false);
    }
  };

  const register = async (userData) => {
    try {
      const result = await authAPI.register(userData);
      if (result.success) {
        return { success: true, user: result.user };
      }
      return { success: false, error: result.message };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  if (isLoading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '100vh' }}>
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <AuthContext.Provider value={{ 
      isAuthenticated, 
      currentUser, 
      login, 
      logout, 
      register,
      setIsAuthenticated,
      setCurrentUser
    }}>
      {children}
    </AuthContext.Provider>
  );
};

