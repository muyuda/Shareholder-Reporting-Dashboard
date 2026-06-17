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

export function useLogin() {
  return {
    mutateAsync: async (credentials: LoginCredentials) => {
      const mockUser: User = {
        id: '1',
        email: credentials.email,
        role: 'ADMIN',
        entity_id: 'ALL',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };
      localStorage.setItem('token', 'mock-token');
      localStorage.setItem('user', JSON.stringify(mockUser));
      return { message: 'Success', data: { token: 'mock-token', user: mockUser } };
    },
    isLoading: false,
  };
}

export function useMe() {
  const token = localStorage.getItem('token');
  const userStr = localStorage.getItem('user');
  const user = token && userStr ? JSON.parse(userStr) : null;
  return {
    data: user,
    isLoading: false,
    error: null,
  };
}
