import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import EntitiesPage from './pages/EntitiesPage';
import UserListPage from './pages/UserListPage';
import SubmissionForm from './components/SubmissionForm';
import { Submission } from './types';

interface AppRouterProps {
    user: string;
    submissions: Submission[];
    handleLogout: () => void;
    handleDelete: (id: string) => void;
    handleAdd: (companyId: string, month: string) => void;
    handleSave: (updated: Submission) => void;
}

const AppRouter = ({ user, submissions, handleLogout, handleDelete, handleAdd, handleSave }: AppRouterProps) => {
    return (
        <Layout user={user} onLogout={handleLogout}>
            <Routes>
                <Route path="/" element={<Navigate to="/dashboard" replace />} />
                <Route path="/dashboard" element={
                    <Dashboard
                        submissions={submissions}
                        onDelete={handleDelete}
                        onAdd={handleAdd}
                    />
                } />
                <Route path="/entities" element={<EntitiesPage />} />
                <Route path="/users" element={<UserListPage />} />
                <Route path="/edit/:id" element={
                    <SubmissionForm
                        submissions={submissions}
                        onSave={handleSave}
                    />
                } />
                <Route path="*" element={<Navigate to="/dashboard" replace />} />
            </Routes>
        </Layout>
    )
}

export default AppRouter;
