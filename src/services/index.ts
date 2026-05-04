import { apiClient } from './apiClient';
import { API_ENDPOINTS } from './api.config';
import { Tenant, Room, Transaction, Notification } from '../types';

/**
 * Tenant Services
 */
export const tenantService = {
  getAll: async () => {
    const response = await apiClient.get<Tenant[]>(API_ENDPOINTS.TENANTS);
    return response.data;
  },

  getById: async (id: string) => {
    const response = await apiClient.get<Tenant>(API_ENDPOINTS.TENANT_BY_ID(id));
    return response.data;
  },

  create: async (data: Omit<Tenant, 'id'>) => {
    const response = await apiClient.post<Tenant>(API_ENDPOINTS.TENANTS, data);
    return response.data;
  },

  update: async (id: string, data: Partial<Tenant>) => {
    const response = await apiClient.put<Tenant>(API_ENDPOINTS.TENANT_BY_ID(id), data);
    return response.data;
  },

  delete: async (id: string) => {
    await apiClient.delete(API_ENDPOINTS.TENANT_BY_ID(id));
  },
};

/**
 * Room Services
 */
export const roomService = {
  getAll: async () => {
    const response = await apiClient.get<Room[]>(API_ENDPOINTS.ROOMS);
    return response.data;
  },

  getById: async (id: string) => {
    const response = await apiClient.get<Room>(API_ENDPOINTS.ROOM_BY_ID(id));
    return response.data;
  },

  create: async (data: Omit<Room, 'id'>) => {
    const response = await apiClient.post<Room>(API_ENDPOINTS.ROOMS, data);
    return response.data;
  },

  update: async (id: string, data: Partial<Room>) => {
    const response = await apiClient.put<Room>(API_ENDPOINTS.ROOM_BY_ID(id), data);
    return response.data;
  },

  delete: async (id: string) => {
    await apiClient.delete(API_ENDPOINTS.ROOM_BY_ID(id));
  },
};

/**
 * Payment Services
 */
export const paymentService = {
  getAll: async () => {
    const response = await apiClient.get<Transaction[]>(API_ENDPOINTS.PAYMENTS);
    return response.data;
  },

  getById: async (id: string) => {
    const response = await apiClient.get<Transaction>(API_ENDPOINTS.PAYMENT_BY_ID(id));
    return response.data;
  },

  create: async (data: Omit<Transaction, 'id'>) => {
    const response = await apiClient.post<Transaction>(API_ENDPOINTS.PAYMENTS, data);
    return response.data;
  },

  update: async (id: string, data: Partial<Transaction>) => {
    const response = await apiClient.put<Transaction>(API_ENDPOINTS.PAYMENT_BY_ID(id), data);
    return response.data;
  },

  delete: async (id: string) => {
    await apiClient.delete(API_ENDPOINTS.PAYMENT_BY_ID(id));
  },
};

/**
 * Notification Services
 */
export const notificationService = {
  getAll: async () => {
    const response = await apiClient.get<Notification[]>(API_ENDPOINTS.NOTIFICATIONS);
    return response.data;
  },

  markAsRead: async (id: string) => {
    const response = await apiClient.patch<Notification>(`${API_ENDPOINTS.NOTIFICATIONS}/${id}`, { unread: false });
    return response.data;
  },
};
