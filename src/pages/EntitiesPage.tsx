import React from 'react';
import { Building2, Loader2 } from 'lucide-react';
import { useEntities } from '../hooks/useEntities';

const EntitiesPage: React.FC = () => {
  const { data: entities, isLoading, error } = useEntities();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="w-8 h-8 animate-spin text-[#74C4E9]" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center text-red-500 py-8">
        Failed to load entities
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Portfolio Entities</h1>
        <p className="text-slate-500 mt-1">Directory of all subsidiary companies and business units.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {entities?.map(entity => (
          <div key={entity.id} className="bg-white rounded-3xl p-6 shadow-xl shadow-slate-200/50 border border-slate-100 hover:scale-[1.02] transition-all duration-300">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 rounded-2xl bg-[#74C4E9]/10 flex items-center justify-center text-[#74C4E9]">
                <Building2 className="w-6 h-6" />
              </div>
              <span className="px-3 py-1 rounded-lg bg-slate-100 text-slate-500 text-xs font-bold font-mono">
                {entity.id}
              </span>
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-1">{entity.name}</h3>
            <p className="text-sm text-slate-500 mb-6 min-h-[40px]">{entity.type}</p>
            <div className="pt-4 border-t border-slate-50 flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Sections</span>
              <span className="text-sm font-bold text-[#74C4E9]">{entity.form_schema?.length || 0}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EntitiesPage;
