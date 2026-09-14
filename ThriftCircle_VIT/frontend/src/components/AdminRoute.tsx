import type { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export const AdminRoute = ({ children }: { children: ReactNode }) => {
  const { user, token, isLoading } = useAuth();

  if (isLoading) return null;
  if (!token) return <Navigate to="/" replace />;
  if (user?.role !== 'admin') return <Navigate to="/listings" replace />;

  return <>{children}</>;
};
