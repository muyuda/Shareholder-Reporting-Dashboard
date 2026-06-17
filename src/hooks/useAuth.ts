import { useMutation, useQuery } from '@tanstack/react-query';
import apiClient from '../services/api';

interface User {
  id: string;
  email: string;
  role: string;
  entity_id: string;
  created_at: string;
  updated_at: string;
}

interface LoginCredentials {
  email: string;
  password: string;
}

interface LoginResponse {
  message: string;
  data: {
    token: string;
    user: User;
  };
}

interface MeResponse {
  data: User;
}

export function useLogin() {
  return useMutation({
    mutationFn: async (credentials: LoginCredentials) => {
      const response = await apiClient.post<LoginResponse>('/auth/login', credentials);
      return response.data;
    },
    onSuccess: (data) => {
      localStorage.setItem('token', data.data.token);
      localStorage.setItem('user', JSON.stringify(data.data.user));
    },
  });
}

export function useMe() {
  return useQuery({
    queryKey: ['me'],
    queryFn: async () => {
      const response = await apiClient.get<MeResponse>('/auth/me');
      return response.data.data;
    },
    enabled: !!localStorage.getItem('token'),
  });
}
