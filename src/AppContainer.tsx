import React, { useState, useEffect } from 'react';
import { BrowserRouter } from 'react-router-dom';
import AppRouter from './Router';
import LoginPage from './pages/LoginPage';
import { Submission } from './types';
import { api } from './services/api';

const AppContainer: React.FC = () => {
  const [user, setUser] = useState<string | null>(null);
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchSubmissions = async () => {
    try {
      const data = await api.submissions.list();
      setSubmissions(data);
    } catch (err) {
      console.error('Failed to fetch submissions', err);
    }
  };

  useEffect(() => {
    const checkAuth = async () => {
      const savedUser = localStorage.getItem('user');
      const token = localStorage.getItem('token');
      if (savedUser && token) {
        setUser(savedUser);
        await fetchSubmissions();
      }
      setLoading(false);
    };
    checkAuth();
  }, []);

  const handleLogin = async (username: string, password: string) => {
    try {
      const response = await api.auth.login(username, password);
      // Assuming response contains { user: { username: string, ... }, token: string }
      // Adjust based on actual backend response structure
      const usernameDisplay = response.user?.username || username;
      localStorage.setItem('token', response.token);
      localStorage.setItem('user', usernameDisplay);
      setUser(usernameDisplay);
      await fetchSubmissions();
    } catch (err: any) {
      throw new Error(err.message || 'Login failed');
    }
  };

  const handleLogout = () => {
    api.auth.logout();
    setUser(null);
    setSubmissions([]);
  };

  const handleAdd = async (companyId: string, month: string) => {
    try {
      const newSub = {
        companyId,
        month,
        submissionDate: new Date().toISOString().split('T')[0],
        data: {}
      };
      const created = await api.submissions.create(newSub);
      setSubmissions(prev => [created, ...prev]);
    } catch (err) {
      alert('Failed to create submission');
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Delete submission?')) {
      try {
        await api.submissions.delete(id);
        setSubmissions(submissions.filter(s => s.id !== id));
      } catch (err) {
        alert('Failed to delete submission');
      }
    }
  };

  const handleSave = async (updated: Submission) => {
    try {
      const result = await api.submissions.update(updated.id, updated);
      setSubmissions(submissions.map(s => s.id === result.id ? result : s));
    } catch (err) {
      alert('Failed to save submission');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-slate-500 font-medium">Loading...</div>
      </div>
    );
  }

  if (!user) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <BrowserRouter>
      <AppRouter
        user={user}
        submissions={submissions}
        handleLogout={handleLogout}
        handleDelete={handleDelete}
        handleAdd={handleAdd}
        handleSave={handleSave}
      />
    </BrowserRouter>
  );
};

export default AppContainer;
