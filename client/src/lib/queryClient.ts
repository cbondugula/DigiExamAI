import { QueryClient } from '@tanstack/react-query';
import axios from 'axios';

// Create axios instance with base configuration
export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000',
  timeout: 10000,
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor to handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Default query function
const defaultQueryFn = async ({ queryKey }: { queryKey: string[] }) => {
  const [url, params] = queryKey;
  const response = await api.get(url, { params });
  return response.data;
};

// API request helper for mutations
export const apiRequest = async (url: string, options: any = {}) => {
  const { method = 'GET', data, params } = options;
  
  const config = {
    method,
    url,
    data,
    params,
  };
  
  const response = await api(config);
  return response.data;
};

// Create query client with default options
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      queryFn: defaultQueryFn,
      staleTime: 5 * 60 * 1000, // 5 minutes
      retry: 1,
    },
  },
});