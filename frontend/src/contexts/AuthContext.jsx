import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkUser = async () => {
      try {
        const token = localStorage.getItem('token');
        if (token) {
          // Placeholder user data since backend integration isn't fully linked
          setUser({ email: 'demo@example.com', name: 'Demo User' }); 
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    checkUser();
  }, []);

  const login = async (email, password) => {
    // API mock
    localStorage.setItem('token', 'dummy-token');
    setUser({ email, name: email.split('@')[0] });
  };

  const register = async (name, email, password) => {
    // API mock
    localStorage.setItem('token', 'dummy-token');
    setUser({ email, name });
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
