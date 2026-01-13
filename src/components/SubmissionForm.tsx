import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Save, FileText, Activity, Check, Plus, Trash2, ChevronDown } from 'lucide-react';
import { COMPANY_SCHEMAS } from '../constants';
import { Submission, FieldDefinition, TableColumn } from '../types';

interface SubmissionFormProps {
  submissions: Submission[];
  onSave: (submission: Submission) => void;
}

// Helper component for table cells
const TableCell = ({ 
  col, 
  value, 
  onChange, 
  recommendationsKey 
}: { 
  col: TableColumn; 
  value: any; 
  onChange: (val: any) => void; 
  recommendationsKey?: string;
}) => {
  const [recommendations, setRecommendations] = useState<string[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (recommendationsKey) {
      const saved = localStorage.getItem(recommendationsKey);
      if (saved) {
        try {
          setRecommendations(JSON.parse(saved));
        } catch (e) {
          console.error("Failed to parse recommendations", e);
        }
      }
    }
  }, [recommendationsKey]);

  // Handle click outside to close the dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const addToRecommendations = () => {
    if (value && typeof value === 'string' && value.trim() !== '' && !recommendations.includes(value)) {
      const newRecs = [...recommendations, value];
      setRecommendations(newRecs);
      localStorage.setItem(recommendationsKey!, JSON.stringify(newRecs));
    }
  };

  const removeFromRecommendations = (item: string) => {
      const newRecs = recommendations.filter(r => r !== item);
      setRecommendations(newRecs);
      localStorage.setItem(recommendationsKey!, JSON.stringify(newRecs));
  }

  const commonClasses = "w-full rounded-lg border border-slate-200 py-2.5 px-3 text-slate-900 focus:ring-2 focus:ring-[#74C4E9] focus:border-transparent outline-none text-sm bg-white transition-all shadow-sm";

  if (recommendationsKey && col.type === 'text') {
    const filteredRecs = recommendations.filter(r => 
        r.toLowerCase().includes((value || '').toLowerCase())
    );

    return (
        <div className="relative w-full" ref={wrapperRef}>
            <div className="relative group">
                <input 
                    className={`${commonClasses} pr-9`}
                    value={value || ''}
                    onChange={(e) => {
                        onChange(e.target.value);
                        if (!isOpen) setIsOpen(true);
                    }}
                    onFocus={() => setIsOpen(true)}
                    placeholder={col.label}
                    autoComplete="off"
                />
                <div 
                    className={`absolute right-0 top-0 h-full w-9 flex items-center justify-center text-slate-400 cursor-pointer hover:text-[#74C4E9] transition-colors`}
                    onClick={() => setIsOpen(!isOpen)}
                >
                    <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180 text-[#74C4E9]' : ''}`} />
                </div>
            </div>

            {isOpen && (
                <div className="absolute top-[calc(100%+6px)] left-0 w-full min-w-[200px] bg-white rounded-xl shadow-xl shadow-slate-200/50 border border-slate-100 z-[100] max-h-60 overflow-y-auto custom-scrollbar p-1.5 animate-in fade-in zoom-in-95 duration-200 origin-top-left">
                    
                    {/* Create New Option */}
                    {value && value.trim() !== '' && !recommendations.includes(value) && (
                        <div 
                            onClick={() => {
                                addToRecommendations();
                            }}
                            className="flex items-center gap-2 px-3 py-2.5 text-sm text-[#74C4E9] font-bold hover:bg-[#74C4E9]/10 rounded-lg cursor-pointer mb-1 transition-colors"
                        >
                            <Plus className="w-4 h-4" />
                            <span className="truncate">Add "{value}"</span>
                        </div>
                    )}

                    {/* Existing Options */}
                    {filteredRecs.length > 0 ? (
                        <div className="space-y-0.5">
                            {filteredRecs.map((rec) => (
                                <div 
                                    key={rec} 
                                    className="group flex items-center justify-between px-3 py-2.5 text-sm text-slate-600 hover:bg-slate-50 hover:text-slate-900 rounded-lg cursor-pointer transition-all"
                                    onClick={() => {
                                        onChange(rec);
                                        setIsOpen(false);
                                    }}
                                >
                                    <span className="truncate flex-1 font-medium">{rec}</span>
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation(); // Prevent selection
                                            removeFromRecommendations(rec);
                                        }}
                                        className="p-1.5 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-md opacity-0 group-hover:opacity-100 transition-all transform scale-90 hover:scale-100"
                                        title="Delete option"
                                    >
                                        <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            ))}
                        </div>
                    ) : (
                       (!value || value.trim() === '') && (
                           <div className="px-3 py-8 text-center text-xs text-slate-400 italic border border-dashed border-slate-200 rounded-lg bg-slate-50/50">
                               No saved options found.
                           </div>
                       )
                    )}
                    
                    {filteredRecs.length === 0 && value && value.trim() !== '' && recommendations.includes(value) && (
                         <div className="px-3 py-3 text-center text-xs text-slate-400 italic">
                            Option already exists.
                        </div>
                    )}
                </div>
            )}
        </div>
    )
  }

  return (
    <input
      type={col.type === 'number' || col.type === 'currency' || col.type === 'percentage' ? 'number' : col.type === 'date' ? 'date' : 'text'}
      className={commonClasses}
      value={value || ''}
      onChange={(e) => onChange(e.target.value)}
      placeholder={col.label}
    />
  );
};


const SubmissionForm: React.FC<SubmissionFormProps> = ({ submissions, onSave }) => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  
  const [submission, setSubmission] = useState<Submission | null>(null);
  const [formData, setFormData] = useState<Record<string, any>>({});
  const [activeSection, setActiveSection] = useState<number>(0);

  useEffect(() => {
    if (id) {
      const found = submissions.find(s => s.id === id);
      if (found) {
        setSubmission(found);
        setFormData(found.data || {});
      } else {
        navigate('/dashboard');
      }
    }
  }, [id, submissions, navigate]);

  // Calculations for DAV
  useEffect(() => {
    if (submission?.companyId !== 'DAV') return;

    const flights = parseFloat(formData.charter_flights_mtd || '0');
    const charterCost = parseFloat(formData.charter_cost_mtd || '0');
    const capacity = parseFloat(formData.seat_capacity || '0');
    const sold = parseFloat(formData.seats_sold || '0');
    const revenue = parseFloat(formData.revenue_mtd || '0');

    let updates: any = {};
    let hasUpdates = false;

    // Helper to check and update
    const check = (key: string, val: number) => {
        // Use a small tolerance for float comparisons if needed, but strict inequality is fine for triggering updates
        if (formData[key] !== val) {
            updates[key] = val;
            hasUpdates = true;
        }
    }

    const avgCharterCost = flights > 0 ? charterCost / flights : 0;
    check('avg_charter_cost', avgCharterCost);

    const loadFactor = capacity > 0 ? (sold / capacity) * 100 : 0;
    check('load_factor', loadFactor);

    const unsoldSeats = Math.max(0, capacity - sold);
    check('unsold_seats', unsoldSeats);

    const avgSellingPrice = sold > 0 ? revenue / sold : 0;
    check('avg_selling_price', avgSellingPrice);

    const revenuePerFlight = flights > 0 ? revenue / flights : 0;
    check('revenue_per_flight', revenuePerFlight);

    if (hasUpdates) {
        setFormData(prev => ({ ...prev, ...updates }));
    }

  }, [
    formData.charter_flights_mtd, 
    formData.charter_cost_mtd, 
    formData.seat_capacity, 
    formData.seats_sold, 
    formData.revenue_mtd,
    submission?.companyId
  ]);


  if (!submission) return null;

  const schema = COMPANY_SCHEMAS.find(c => c.id === submission.companyId);

  if (!schema) return <div>Invalid Configuration</div>;

  const handleChange = (key: string, value: any) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    onSave({
      ...submission,
      data: formData,
      submissionDate: new Date().toISOString().split('T')[0] // Update modified date
    });
    navigate('/dashboard');
  };

  const renderField = (field: FieldDefinition) => {
    const value = formData[field.key];
    
    const commonClasses = `w-full rounded-xl border-0 py-3 px-4 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-200 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-[#74C4E9] sm:text-sm sm:leading-6 transition-all duration-200 ${field.readOnly ? 'bg-slate-100 text-slate-500 cursor-not-allowed' : 'bg-slate-50 focus:bg-white'}`;

    if (field.type === 'checklist' && field.options) {
        const currentValues: string[] = Array.isArray(value) ? value : [];
        return (
            <div className="grid grid-cols-2 gap-3">
                {field.options.map(opt => {
                    const isSelected = currentValues.includes(opt);
                    return (
                        <div 
                            key={opt}
                            onClick={() => {
                                if (field.readOnly) return;
                                const newValues = isSelected 
                                    ? currentValues.filter(v => v !== opt)
                                    : [...currentValues, opt];
                                handleChange(field.key, newValues);
                            }}
                            className={`cursor-pointer px-4 py-3 rounded-xl border flex items-center gap-3 transition-all duration-200 ${
                                isSelected 
                                ? 'bg-[#74C4E9]/10 border-[#74C4E9] text-[#74C4E9]' 
                                : 'bg-slate-50 border-slate-200 text-slate-600 hover:border-[#74C4E9]/50 hover:bg-white'
                            } ${field.readOnly ? 'opacity-50 cursor-not-allowed' : ''}`}
                        >
                            <div className={`w-5 h-5 rounded-md flex items-center justify-center border transition-all ${
                                isSelected ? 'bg-[#74C4E9] border-[#74C4E9]' : 'bg-white border-slate-300'
                            }`}>
                                {isSelected && <Check className="w-3.5 h-3.5 text-white" />}
                            </div>
                            <span className="text-sm font-bold">{opt}</span>
                        </div>
                    )
                })}
            </div>
        );
    }

    if (field.type === 'table' && field.columns) {
        const rows: any[] = Array.isArray(value) ? value : [];
        
        const addRow = () => {
            if (field.readOnly) return;
            if (field.maxRows && rows.length >= field.maxRows) return;
            const newRow: any = {};
            field.columns?.forEach(c => newRow[c.key] = '');
            handleChange(field.key, [...rows, newRow]);
        };

        const updateRow = (idx: number, colKey: string, val: any) => {
            if (field.readOnly) return;
            const newRows = [...rows];
            newRows[idx] = { ...newRows[idx], [colKey]: val };
            handleChange(field.key, newRows);
        };

        const removeRow = (idx: number) => {
            if (field.readOnly) return;
            handleChange(field.key, rows.filter((_, i) => i !== idx));
        };

        return (
            <div className="border border-slate-200 rounded-xl overflow-hidden bg-slate-50/50">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-slate-100 text-slate-500 font-bold">
                            <tr>
                                {field.columns.map(c => (
                                    <th key={c.key} className="px-4 py-3 whitespace-nowrap">{c.label}</th>
                                ))}
                                {!field.readOnly && <th className="px-4 py-3 w-10"></th>}
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 bg-white">
                            {rows.map((row, idx) => (
                                <tr key={idx}>
                                    {field.columns?.map((c, cIdx) => (
                                        <td key={c.key} className="px-4 py-2 min-w-[150px]">
                                            <TableCell 
                                                col={c} 
                                                value={row[c.key]} 
                                                onChange={(val) => updateRow(idx, c.key, val)}
                                                recommendationsKey={cIdx === 0 ? field.recommendationsKey : undefined}
                                            />
                                        </td>
                                    ))}
                                    {!field.readOnly && (
                                        <td className="px-4 py-2 text-center w-10">
                                            <button 
                                                onClick={() => removeRow(idx)}
                                                className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </td>
                                    )}
                                </tr>
                            ))}
                            {rows.length === 0 && (
                                <tr>
                                    <td colSpan={(field.columns.length || 0) + 1} className="px-4 py-8 text-center text-slate-400 italic">
                                        No entries yet. Add a row to get started.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
                {(!field.maxRows || rows.length < field.maxRows) && !field.readOnly && (
                    <div className="p-3 border-t border-slate-200 bg-slate-50">
                        <button 
                            onClick={addRow}
                            className="flex items-center gap-2 text-sm font-bold text-[#74C4E9] hover:text-[#5BAACE] px-3 py-2 rounded-lg hover:bg-[#74C4E9]/10 transition-colors"
                        >
                            <Plus className="w-4 h-4" />
                            Add Row
                        </button>
                    </div>
                )}
            </div>
        );
    }

    if (field.type === 'textarea') {
      return (
        <textarea
          rows={4}
          className={commonClasses}
          value={value || ''}
          onChange={(e) => handleChange(field.key, e.target.value)}
          placeholder={field.placeholder || "Enter details..."}
          readOnly={field.readOnly}
        />
      );
    }

    return (
      <div className="relative">
        {field.type === 'currency' && (
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
            <span className="text-slate-500 sm:text-sm">Rp</span>
          </div>
        )}
        <input
          type={field.type === 'date' ? 'date' : field.type === 'number' || field.type === 'currency' || field.type === 'percentage' ? 'number' : 'text'}
          className={`${commonClasses} ${field.type === 'currency' ? 'pl-10' : ''} ${field.type === 'percentage' ? 'pr-8' : ''}`}
          value={value || ''}
          onChange={(e) => handleChange(field.key, e.target.value)}
          placeholder={field.placeholder}
          readOnly={field.readOnly}
        />
        {field.type === 'percentage' && (
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
            <span className="text-slate-500 sm:text-sm">%</span>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-6 pb-20">
      <div className="flex items-center justify-between">
        <button 
          onClick={() => navigate('/dashboard')}
          className="flex items-center text-slate-500 hover:text-[#74C4E9] transition-colors font-medium"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to Dashboard
        </button>
        <div className="flex gap-3">
            <div className="px-4 py-1.5 rounded-full bg-[#74C4E9]/10 text-[#74C4E9] text-sm font-bold border border-[#74C4E9]/20">
                {submission.month}
            </div>
             <div className="px-4 py-1.5 rounded-full bg-[#A2D8F0]/20 text-slate-600 text-sm font-bold border border-[#A2D8F0]/30">
                {schema.name}
            </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar Navigation for Form Sections */}
        <div className="lg:w-64 flex-shrink-0">
          <div className="sticky top-28 space-y-2">
            <h3 className="px-3 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4">
              Sections
            </h3>
            {schema.sections.map((section, idx) => (
              <button
                key={idx}
                onClick={() => setActiveSection(idx)}
                className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 flex items-center gap-3 ${
                  activeSection === idx
                    ? 'bg-gradient-to-r from-[#74C4E9] to-[#A2D8F0] text-white shadow-lg shadow-[#74C4E9]/30 scale-105'
                    : 'bg-white text-slate-600 hover:bg-slate-100'
                }`}
              >
                <Activity className={`w-4 h-4 ${activeSection === idx ? 'text-white' : 'text-slate-400'}`} />
                {section.title}
              </button>
            ))}
            
            <button
                onClick={handleSave}
                className="w-full mt-8 px-4 py-3 rounded-xl bg-gradient-to-r from-[#74C4E9] to-[#A2D8F0] text-white font-bold shadow-lg shadow-[#74C4E9]/20 hover:scale-105 transition-all flex items-center justify-center gap-2"
            >
                <Save className="w-5 h-5" />
                Save Submission
            </button>
          </div>
        </div>

        {/* Form Area */}
        <div className="flex-1">
          <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100">
            <div className="flex items-center gap-4 mb-8 pb-6 border-b border-slate-100">
              <div className="w-12 h-12 rounded-2xl bg-[#74C4E9]/10 flex items-center justify-center text-[#74C4E9]">
                <FileText className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-slate-900">{schema.sections[activeSection].title}</h2>
                <p className="text-slate-500 mt-1">Fill in the details for this section.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
              {schema.sections[activeSection].fields.map((field) => (
                <div key={field.key} className={field.type === 'textarea' || field.type === 'checklist' || field.type === 'table' ? 'col-span-1 md:col-span-2' : 'col-span-1'}>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    {field.label}
                  </label>
                  {renderField(field)}
                </div>
              ))}
            </div>
            
            <div className="mt-12 flex justify-between pt-6 border-t border-slate-100">
                 <button
                    disabled={activeSection === 0}
                    onClick={() => setActiveSection(p => Math.max(0, p - 1))}
                    className={`px-6 py-2.5 rounded-xl text-sm font-semibold transition-colors ${activeSection === 0 ? 'text-slate-300 cursor-not-allowed' : 'text-slate-600 hover:bg-slate-100'}`}
                 >
                    Previous Section
                 </button>
                 <button
                    disabled={activeSection === schema.sections.length - 1}
                    onClick={() => setActiveSection(p => Math.min(schema.sections.length - 1, p + 1))}
                    className={`px-6 py-2.5 rounded-xl text-sm font-semibold transition-colors ${activeSection === schema.sections.length - 1 ? 'text-slate-300 cursor-not-allowed' : 'bg-slate-900 text-white hover:bg-slate-800 shadow-lg'}`}
                 >
                    Next Section
                 </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubmissionForm;