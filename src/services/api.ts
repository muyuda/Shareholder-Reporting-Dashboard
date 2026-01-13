import axios from 'axios';

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8080/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor: attach JWT from localStorage
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor: handle 401 errors
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      // Don't redirect - let React state handle showing login page
    }
    return Promise.reject(error);
  }
);

// Helper to map API submission to frontend format
const mapSubmission = (s: any) => ({
  id: s.id,
  companyId: s.entity_id,
  month: s.month,
  submissionDate: s.submitted_at?.split('T')[0] || '',
  data: s.data,
});

// Helper to map API user to frontend format
const mapUser = (u: any) => ({
  id: u.id,
  username: u.email?.split('@')[0] || u.email,
  fullName: u.email?.split('@')[0] || u.email,
  role: u.role === 'admin' ? 'ADMIN' : 'PIC',
  companyId: u.entity_id || 'ALL',
});

// API methods for backward compatibility
export const api = {
  auth: {
    login: async (email: string, password: string) => {
      const response = await apiClient.post('/auth/login', { email, password });
      return response.data.data;
    },
    logout: () => {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    },
  },
  submissions: {
    list: async () => {
      const response = await apiClient.get('/submissions');
      return response.data.data.map(mapSubmission);
    },
    get: async (id: string) => {
      const response = await apiClient.get(`/submissions/${id}`);
      return mapSubmission(response.data.data);
    },
    create: async (data: any) => {
      const payload = {
        entity_id: data.companyId,
        month: data.month,
        data: data.data || {},
      };
      const response = await apiClient.post('/submissions', payload);
      return mapSubmission(response.data.data);
    },
    update: async (id: string, data: any) => {
      const response = await apiClient.put(`/submissions/${id}`, { data: data.data });
      return mapSubmission(response.data.data);
    },
    delete: async (id: string) => {
      const response = await apiClient.delete(`/submissions/${id}`);
      return response.data;
    },
  },
  users: {
    list: async () => {
      const response = await apiClient.get('/users');
      return response.data.data.map(mapUser);
    },
  },
};

export default apiClient;
