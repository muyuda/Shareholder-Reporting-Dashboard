const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api';

const getHeaders = () => {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
};

const handleResponse = async (response: Response) => {
  if (!response.ok) {
    if (response.status === 401) {
      // Jangan hapus token/user atau reload halaman secara otomatis agar tidak terjadi looping ke halaman login.
      console.warn('Unauthorized API call bypassed.');
      throw new Error('Session expired');
    }
    const error = await response.json().catch(() => ({ message: 'An error occurred' }));
    throw new Error(error.message || 'Request failed');
  }
  return response.json();
};

export const api = {
  auth: {
    login: async (email: string, password: string) => {
      const response = await fetch(`${BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      return handleResponse(response);
    },
    logout: () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
    }
  },
  submissions: {
    list: async () => {
      const response = await fetch(`${BASE_URL}/submissions`, {
        headers: getHeaders(),
      });
      const result = await handleResponse(response);
      const data = result.data || result;
      return data.map((s: any) => ({
        ...s,
        companyId: s.entity_id || s.companyId
      }));
    },
    get: async (id: string) => {
      const response = await fetch(`${BASE_URL}/submissions/${id}`, {
        headers: getHeaders(),
      });
      const result = await handleResponse(response);
      const s = result.data || result;
      return {
        ...s,
        companyId: s.entity_id || s.companyId
      };
    },
    create: async (data: any) => {
      // Backend expects entity_id
      const payload = {
        entity_id: data.companyId,
        month: data.month,
        data: data.data || {}
      };
      const response = await fetch(`${BASE_URL}/submissions`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify(payload),
      });
      const result = await handleResponse(response);
      return result.data || result;
    },
    update: async (id: string, data: any) => {
      const response = await fetch(`${BASE_URL}/submissions/${id}`, {
        method: 'PUT',
        headers: getHeaders(),
        body: JSON.stringify({ data: data.data }),
      });
      const result = await handleResponse(response);
      return result.data || result;
    },
    delete: async (id: string) => {
      const response = await fetch(`${BASE_URL}/submissions/${id}`, {
        method: 'DELETE',
        headers: getHeaders(),
      });
      return handleResponse(response);
    },
  },
  users: {
    list: async () => {
      const response = await fetch(`${BASE_URL}/users`, {
        headers: getHeaders(),
      });
      const result = await handleResponse(response);
      return result.data || result;
    },
  },
};
