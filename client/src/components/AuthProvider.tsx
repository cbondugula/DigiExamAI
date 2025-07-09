import React, { useEffect } from 'react';
import { useAuth } from '../lib/auth';

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const { user, token, isAuthenticated } = useAuth();

  useEffect(() => {
    // Initialize auth state from localStorage on app start
    const savedToken = localStorage.getItem('token');
    const savedUser = localStorage.getItem('user');
    
    if (savedToken && savedUser) {
      try {
        const parsedUser = JSON.parse(savedUser);
        useAuth.setState({ 
          user: parsedUser, 
          token: savedToken, 
          isAuthenticated: true 
        });
      } catch (error) {
        console.error('Error parsing saved user data:', error);
        localStorage.removeItem('token');
        localStorage.removeItem('user');
      }
    }
  }, []);

  return <>{children}</>;
}