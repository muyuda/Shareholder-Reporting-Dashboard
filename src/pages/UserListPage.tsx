import React, { useState } from 'react';
import { Plus, ShieldCheck } from 'lucide-react';
import { COMPANY_SCHEMAS } from '../constants';
import { User } from '../types';

const mockUsers: User[] = [
  { id: '1', username: 'admin', fullName: 'Administrator', role: 'ADMIN', companyId: 'ALL' },
  { id: '2', username: 'johan', fullName: 'Johan Wijaya', role: 'PIC', companyId: 'JTI' },
  { id: '3', username: 'sarah', fullName: 'Sarah Amelia', role: 'PIC', companyId: 'KHL' },
  { id: '4', username: 'budi', fullName: 'Budi Santoso', role: 'PIC', companyId: 'SLD' },
  { id: '5', username: 'eko', fullName: 'Eko Prasetyo', role: 'PIC', companyId: 'GHE' },
];

const UserListPage: React.FC = () => {
  const [users] = useState<User[]>(mockUsers);
  const loading = false;

  if (loading) return <div className="p-8 text-center text-slate-500">Loading users...</div>;

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">User Management</h1>
          <p className="text-slate-500 mt-1">Manage system access and entity assignments.</p>
        </div>
        <button className="flex items-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-2xl font-bold shadow-xl hover:bg-slate-800 transition-all">
          <Plus className="w-5 h-5" />
          Add User
        </button>
      </div>

      <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-50/50 border-b border-slate-100">
              <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-wider">User</th>
              <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-wider">Role</th>
              <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-wider">Assigned Entity</th>
              <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-wider text-right">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {users.map(user => (
              <tr key={user.id} className="hover:bg-slate-50/50 transition-colors">
                <td className="px-8 py-6">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#74C4E9] to-[#A2D8F0] flex items-center justify-center text-white font-bold">
                      {user.fullName.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-900">{user.fullName}</p>
                      <p className="text-xs text-slate-400">@{user.username}</p>
                    </div>
                  </div>
                </td>
                <td className="px-8 py-6">
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${
                    user.role === 'ADMIN' ? 'bg-purple-50 text-purple-600 border border-purple-100' : 'bg-blue-50 text-blue-600 border border-blue-100'
                  }`}>
                    <ShieldCheck className="w-3 h-3" />
                    {user.role}
                  </span>
                </td>
                <td className="px-8 py-6">
                  {user.companyId === 'ALL' ? (
                    <span className="text-sm font-medium text-slate-600">All Portfolio Companies</span>
                  ) : (
                    <div className="flex flex-col">
                      <span className="text-sm font-bold text-slate-900">
                        {COMPANY_SCHEMAS.find(c => c.id === user.companyId)?.name}
                      </span>
                      <span className="text-xs text-slate-400 font-mono">{user.companyId}</span>
                    </div>
                  )}
                </td>
                <td className="px-8 py-6 text-right">
                  <span className="inline-flex items-center gap-1.5 text-green-500 text-xs font-bold">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    Active
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UserListPage;
