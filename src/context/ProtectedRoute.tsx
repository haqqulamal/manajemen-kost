import React from 'react';
import { useAuth, UserRole } from './AuthContext';

interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredRoles?: UserRole[];
  fallback?: React.ReactNode;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  children,
  requiredRoles = ['admin', 'user', 'tenant'],
  fallback,
}) => {
  const { canAccess, isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return fallback || <div>Not authenticated</div>;
  }

  if (!canAccess(requiredRoles)) {
    return fallback || <div>Access denied</div>;
  }

  return <>{children}</>;
};

interface ConditionalRenderProps {
  children: React.ReactNode;
  roles?: UserRole[];
  fallback?: React.ReactNode;
}

export const ConditionalRender: React.FC<ConditionalRenderProps> = ({
  children,
  roles = ['admin'],
  fallback = null,
}) => {
  const { canAccess } = useAuth();

  if (canAccess(roles)) {
    return <>{children}</>;
  }

  return <>{fallback}</>;
};
