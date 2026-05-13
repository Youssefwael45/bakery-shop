import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/Authcontext';

/**
 * PrivateRoute component for role-based access control.
 *
 * @param {object} props - The component props.
 * @param {React.ReactNode} props.children - The child components to render if access is granted.
 * @param {string[]} [props.allowedRoles] - An array of roles that are allowed to access this route.
 * If not provided, any authenticated user can access.
 */
const PrivateRoute = ({ children, allowedRoles }) => {
  const { user, loading } = useAuth();

  // If authentication state is still loading, render nothing or a loading spinner
  if (loading) {
    return null; // Or a loading indicator
  }

  // If no user is logged in, redirect to login page
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // If allowedRoles are specified, check if the user's role is included
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    // If the user's role is not allowed, redirect to home or a forbidden page
    return <Navigate to="/" replace />;
  }

  // If authenticated and role is allowed (or no specific roles are required), render children
  return children;
};

export default PrivateRoute;
