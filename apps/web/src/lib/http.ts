import axios, { AxiosInstance } from 'axios';
import { useAuthStore } from '../stores/auth.store';

export const http: AxiosInstance = axios.create({
  baseURL: '/api/v1',
  timeout: 10_000,
});

http.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token;
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

http.interceptors.response.use(
  (r) => r,
  (err) => {
    if (err?.response?.status === 401) useAuthStore.getState().logout();
    return Promise.reject(err);
  },
);
