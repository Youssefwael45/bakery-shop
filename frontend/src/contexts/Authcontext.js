import React, { createContext, useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getUsers } from '../services/api';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    // Check for user in localStorage on initial load
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      // Get all users and find matching credentials
      const response = await getUsers();
      const users = response.data || [];
      
      const foundUser = users.find(u => 
        u.email === email && u.password === password
      );

      if (!foundUser) {
        throw new Error('Invalid email or password');
      }

      // Set user in state and localStorage
      setUser(foundUser);
      localStorage.setItem('user', JSON.stringify(foundUser));
      
      // Redirect based on role
      if (foundUser.role === 'admin') {
        navigate('/users');
      } else {
        navigate('/');
      }

      return foundUser;
    } catch (error) {
      throw error;
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
    navigate('/login');
  };

  const isAdmin = () => {
    return user?.role === 'admin';
  };

  const isOrganizer = () => {
    return user?.role === 'organizer';
  };

  const isAttendee = () => {
    return user?.role === 'attendee';
  };

  const value = {
    user,
    loading,
    login,
    logout,
    isAdmin,
    isOrganizer,
    isAttendee
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}