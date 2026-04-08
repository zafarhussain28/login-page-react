import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('popx_user');
    const authFlag = localStorage.getItem('popx_isAuthenticated');
    
    if (storedUser && authFlag === 'true') {
      setUser(JSON.parse(storedUser));
      setIsAuthenticated(true);
    }
    setLoading(false);
  }, []);

  const register = (userData) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        localStorage.setItem('popx_user', JSON.stringify(userData));
        localStorage.setItem('popx_isAuthenticated', 'true');
        setUser(userData);
        setIsAuthenticated(true);
        resolve({ success: true });
      }, 800);
    });
  };

  const login = (email, password) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const storedUser = JSON.parse(localStorage.getItem('popx_user'));
        if (storedUser && storedUser.email === email && storedUser.password === password) {
          localStorage.setItem('popx_isAuthenticated', 'true');
          setUser(storedUser);
          setIsAuthenticated(true);
          resolve({ success: true });
        } else {
          reject({ message: 'Invalid email or password' });
        }
      }, 800);
    });
  };

  const logout = () => {
    localStorage.removeItem('popx_isAuthenticated');
    // We keep the user data in localStorage per typical mock requirements, 
    // but the session flag is removed. 
    // If the user wants to clear everything:
    // localStorage.removeItem('popx_user');
    setIsAuthenticated(false);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
