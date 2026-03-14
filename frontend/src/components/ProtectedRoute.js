import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import LoadingSpinner from './UI/LoadingSpinner';

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();

  // Agar loading ho rahi hai to spinner dikhao
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  // Agar user login nahi hai to signin page par bhejo
  if (!user) {
    return <Navigate to="/signin" replace />;
  }

  // Agar user login hai to children component render karo
  return children;
};

export default ProtectedRoute;