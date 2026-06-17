import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Search, Trash2, Edit2, Building2, Calendar } from 'lucide-react';
import CustomDropdown from '../components/CustomDropdown';
import { COMPANY_SCHEMAS, MONTHS } from '../constants';
import { Submission } from '../types';

interface DashboardProps {
  submissions: Submission[];
  onDelete: (id: string) => void;
  onAdd: (companyId: string, month: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ submissions, onDelete, onAdd }) => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCompany, setSelectedCompany] = useState('ALL');
  const [selectedMonth, setSelectedMonth] = useState('ALL');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newCompanyId, setNewCompanyId] = useState(COMPANY_SCHEMAS[0].id);
  const [newMonth, setNewMonth] = useState(MONTHS[0]);
  const [addError, setAddError] = useState('');

  const filteredSubmissions = submissions.filter(s => {
    const companyName = COMPANY_SCHEMAS.find(c => c.id === s.companyId)?.name || s.companyId;
    const matchesSearch = 
      companyName.toLowerCase().includes(searchTerm.toLowerCase()) || 
      s.companyId.toLowerCase().includes(searchTerm.toLowerCase()) || 
      s.month.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCompany = selectedCompany === 'ALL' || s.companyId === selectedCompany;
    const matchesMonth = selectedMonth === 'ALL' || s.month === selectedMonth;
    return matchesSearch && matchesCompany && matchesMonth;
  });

  const handleAddSubmit = () => {
    // Check if exists
    const exists = submissions.some(s => s.companyId === newCompanyId && s.month === newMonth);
    if (exists) {
        setAddError('A submission for this company and month already exists.');
        return;
    }
    onAdd(newCompanyId, newMonth);
    setIsAddModalOpen(false);
    setAddError('');
  };

  const getCompanyName = (id: string) => COMPANY_SCHEMAS.find(c => c.id === id)?.name || id;

  // Prepare Dropdown Options
  const companyOptions = [
    { value: 'ALL', label: 'All Companies' },
    ...COMPANY_SCHEMAS.map(c => ({ value: c.id, label: c.name }))
  ];

  const monthOptions = [
    { value: 'ALL', label: 'All Months' },
    ...MONTHS.map(m => ({ value: m, label: m }))
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Monthly Submissions</h1>
          <p className="text-slate-500 mt-1">Manage performance reporting cycles across all entities.</p>
        </div>
        <button
          onClick={() => setIsAddModalOpen(true)}
          className="group flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-[#74C4E9] to-[#A2D8F0] text-white rounded-2xl font-bold shadow-xl shadow-[#74C4E9]/20 hover:scale-105 transition-all"
        >
          <Plus className="w-5 h-5 group-hover:rotate-90 transition-transform" />
          New Submission
        </button>
      </div>

      {/* Control Bar: Search & Filters */}
      <div className="flex flex-col xl:flex-row gap-4">
        {/* Search */}
        <div className="relative flex-1 group z-10">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-hover:text-[#74C4E9] transition-colors w-5 h-5" />
          <input
            type="text"
            placeholder="Search by text..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-4 rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-md hover:border-[#74C4E9]/30 text-slate-700 placeholder:text-slate-400 focus:ring-4 focus:ring-[#74C4E9]/10 focus:border-[#74C4E9] outline-none transition-all font-medium"
          />
        </div>

        {/* Filters Container */}
        <div className="flex flex-col sm:flex-row gap-4 z-20">
          <CustomDropdown 
            value={selectedCompany} 
            onChange={setSelectedCompany} 
            options={companyOptions} 
            icon={Building2} 
            placeholder="Select Company" 
          />
          
          <div className="min-w-[200px]">
            <CustomDropdown 
                value={selectedMonth} 
                onChange={setSelectedMonth} 
                options={monthOptions} 
                icon={Calendar} 
                placeholder="Select Month" 
            />
          </div>
        </div>
      </div>

      {/* Data Table */}
      <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden z-0 relative">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-100">
                <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-wider">Month</th>
                <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-wider">Submission Date</th>
                <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-wider">Company Name</th>
                <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredSubmissions.length > 0 ? (
                filteredSubmissions.map((sub) => (
                  <tr key={sub.id} className="group hover:bg-[#74C4E9]/5 transition-colors">
                    <td className="px-8 py-6">
                      <span className="inline-flex items-center px-3 py-1 rounded-lg bg-[#74C4E9]/10 text-[#74C4E9] text-xs font-bold border border-[#74C4E9]/20">
                        {sub.month}
                      </span>
                    </td>
                    <td className="px-8 py-6 text-sm font-medium text-slate-600">
                      {sub.submissionDate}
                    </td>
                    <td className="px-8 py-6">
                       <div className="flex flex-col">
                            <span className="text-sm font-bold text-slate-900">{getCompanyName(sub.companyId)}</span>
                            <span className="text-xs text-slate-400 font-mono">{sub.companyId}</span>
                       </div>
                    </td>
                    <td className="px-8 py-6 text-right">
                      {/* Fixed: Actions are now visible permanently */}
                      <div className="flex items-center justify-end gap-3 transition-opacity">
                        <button
                          onClick={() => navigate(`/edit/${sub.id}`)}
                          className="p-2 bg-white border border-slate-200 rounded-xl text-slate-600 hover:text-[#74C4E9] hover:border-[#74C4E9] hover:shadow-md transition-all flex items-center gap-2 px-3"
                        >
                          <Edit2 className="w-4 h-4" />
                          <span className="text-xs font-bold">Edit</span>
                        </button>
                        <button
                          onClick={() => onDelete(sub.id)}
                          className="p-2 bg-white border border-slate-200 rounded-xl text-slate-400 hover:text-red-500 hover:border-red-200 hover:shadow-md transition-all"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4} className="px-8 py-12 text-center text-slate-400">
                    No submissions found matching your filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
          <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-lg w-full transform transition-all animate-in fade-in zoom-in-95 duration-200">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">New Submission</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Company</label>
                <select 
                    value={newCompanyId} 
                    onChange={e => setNewCompanyId(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:ring-2 focus:ring-[#74C4E9] outline-none"
                >
                    {COMPANY_SCHEMAS.map(c => (
                        <option key={c.id} value={c.id}>{c.name} ({c.id})</option>
                    ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Month</label>
                <select 
                    value={newMonth} 
                    onChange={e => setNewMonth(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:ring-2 focus:ring-[#74C4E9] outline-none"
                >
                    {MONTHS.map(m => (
                        <option key={m} value={m}>{m}</option>
                    ))}
                </select>
              </div>

              {addError && (
                  <div className="p-3 bg-red-50 text-red-600 rounded-xl text-sm font-medium">
                      {addError}
                  </div>
              )}
            </div>

            <div className="flex gap-3 mt-8">
              <button 
                onClick={() => setIsAddModalOpen(false)}
                className="flex-1 py-3 rounded-xl font-bold text-slate-600 hover:bg-slate-100 transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={handleAddSubmit}
                className="flex-1 py-3 rounded-xl bg-gradient-to-r from-[#74C4E9] to-[#A2D8F0] text-white font-bold shadow-lg shadow-[#74C4E9]/20 hover:shadow-[#74C4E9]/40 hover:scale-[1.02] transition-all"
              >
                Create
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;