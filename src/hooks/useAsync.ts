import { useState, useEffect, useCallback } from 'react';
import { tenantService, roomService, paymentService, notificationService } from '../services';
import { Tenant, Room, Transaction, Notification } from '../types';

interface UseAsyncState<T> {
  data: T | null;
  loading: boolean;
  error: Error | null;
}

/**
 * Generic hook for async operations
 */
function useAsync<T>(asyncFunction: () => Promise<T>, immediate = true): UseAsyncState<T> {
  const [state, setState] = useState<UseAsyncState<T>>({
    data: null,
    loading: immediate,
    error: null,
  });

  const execute = useCallback(async () => {
    setState({ data: null, loading: true, error: null });
    try {
      const response = await asyncFunction();
      setState({ data: response, loading: false, error: null });
      return response;
    } catch (error) {
      setState({ data: null, loading: false, error: error as Error });
      throw error;
    }
  }, [asyncFunction]);

  useEffect(() => {
    if (immediate) {
      execute();
    }
  }, [execute, immediate]);

  return state;
}

/**
 * Hook for fetching all tenants
 */
export const useTenants = () => {
  return useAsync<Tenant[]>(() => tenantService.getAll());
};

/**
 * Hook for fetching a single tenant
 */
export const useTenant = (id: string | null) => {
  return useAsync<Tenant>(() => tenantService.getById(id!), !!id);
};

/**
 * Hook for fetching all rooms
 */
export const useRooms = () => {
  return useAsync<Room[]>(() => roomService.getAll());
};

/**
 * Hook for fetching a single room
 */
export const useRoom = (id: string | null) => {
  return useAsync<Room>(() => roomService.getById(id!), !!id);
};

/**
 * Hook for fetching all payments
 */
export const usePayments = () => {
  return useAsync<Transaction[]>(() => paymentService.getAll());
};

/**
 * Hook for fetching a single payment
 */
export const usePayment = (id: string | null) => {
  return useAsync<Transaction>(() => paymentService.getById(id!), !!id);
};

/**
 * Hook for fetching notifications
 */
export const useNotifications = () => {
  return useAsync<Notification[]>(() => notificationService.getAll());
};
