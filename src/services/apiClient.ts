import axios, { AxiosInstance, AxiosError } from 'axios';
import { API_CONFIG } from './api.config';

class ApiClient {
  public instance: AxiosInstance;

  constructor() {
    this.instance = axios.create(API_CONFIG);

    // Request interceptor
    this.instance.interceptors.request.use(
      (config) => {
        const token = localStorage.getItem('authToken');
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    // Response interceptor
    this.instance.interceptors.response.use(
      (response) => response,
      (error: AxiosError) => {
        if (error.response?.status === 401) {
          // Handle unauthorized
          localStorage.removeItem('authToken');
          localStorage.removeItem('user');
          // Only redirect if not already on login page
          if (!window.location.pathname.includes('/login')) {
            window.location.href = '/login';
          }
        }
        return Promise.reject(error);
      }
    );
  }

  get<T>(url: string, config = {}) {
    return this.instance.get<T>(url, config);
  }

  post<T>(url: string, data?: any, config = {}) {
    return this.instance.post<T>(url, data, config);
  }

  put<T>(url: string, data?: any, config = {}) {
    return this.instance.put<T>(url, data, config);
  }

  delete<T>(url: string, config = {}) {
    return this.instance.delete<T>(url, config);
  }

  patch<T>(url: string, data?: any, config = {}) {
    return this.instance.patch<T>(url, data, config);
  }

  // Direct access to axios instance for advanced usage
  get defaults() {
    return this.instance.defaults;
  }
}

export const apiClient = new ApiClient().instance;
