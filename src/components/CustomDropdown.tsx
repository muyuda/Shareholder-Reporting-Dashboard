import React, { useState } from 'react';
import { ChevronDown, Check } from 'lucide-react';

interface CustomDropdownProps {
  value: string;
  onChange: (val: string) => void;
  options: { value: string; label: string }[];
  icon: React.ElementType;
  placeholder: string;
}

const CustomDropdown: React.FC<CustomDropdownProps> = ({ value, onChange, options, icon: Icon, placeholder }) => {
  const [isOpen, setIsOpen] = useState(false);
  const selectedLabel = options.find(o => o.value === value)?.label || placeholder;

  return (
    <div className="relative min-w-[240px] group">
      {/* Invisible backdrop to handle click-outside */}
      {isOpen && (
        <div className="fixed inset-0 z-[55] cursor-default" onClick={() => setIsOpen(false)} />
      )}

      {/* Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`relative w-full flex items-center justify-between pl-12 pr-4 py-4 rounded-2xl border bg-white shadow-sm transition-all duration-300 outline-none
           ${isOpen 
             ? 'border-[#74C4E9] ring-4 ring-[#74C4E9]/10 shadow-lg shadow-[#74C4E9]/10' 
             : 'border-slate-200 hover:border-[#74C4E9]/30 hover:shadow-md'
           }
        `}
      >
        <div className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors duration-300 pointer-events-none ${isOpen ? 'text-[#74C4E9]' : 'text-slate-400 group-hover:text-[#74C4E9]'}`}>
          <Icon className="w-5 h-5" />
        </div>
        
        <span className={`font-bold text-sm truncate mr-2 text-left ${value === 'ALL' ? 'text-slate-700' : 'text-slate-900'}`}>
          {selectedLabel}
        </span>
        
        <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform duration-300 ${isOpen ? 'rotate-180 text-[#74C4E9]' : ''}`} />
      </button>

      {/* Dropdown Menu */}
      <div 
        className={`absolute top-[calc(100%+8px)] left-0 w-full bg-white rounded-2xl shadow-2xl shadow-slate-200/50 border border-slate-100 overflow-hidden z-[60] transition-all duration-300 origin-top
          ${isOpen 
            ? 'opacity-100 scale-100 translate-y-0' 
            : 'opacity-0 scale-95 -translate-y-2 pointer-events-none'
          }
        `}
      >
        <div className="max-h-[320px] overflow-y-auto p-2 space-y-1 custom-scrollbar">
          {options.map((option) => {
            const isSelected = value === option.value;
            return (
              <div
                key={option.value}
                onClick={() => {
                  onChange(option.value);
                  setIsOpen(false);
                }}
                className={`px-4 py-3 rounded-xl text-sm font-bold cursor-pointer transition-all duration-200 flex items-center justify-between group/item
                  ${isSelected 
                    ? 'bg-[#74C4E9]/10 text-[#74C4E9]' 
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900 hover:pl-5' // slight movement effect
                  }
                `}
              >
                <span>{option.label}</span>
                {isSelected && (
                  <Check className="w-4 h-4 text-[#74C4E9]" />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default CustomDropdown;
