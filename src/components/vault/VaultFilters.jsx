import { useState, useRef, useEffect } from 'react';
import { ChevronDown, Filter, SortDesc } from 'lucide-react';

// Internal Dropdown Component
const FilterDropdown = ({ icon: Icon, options, value, onChange, label }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleEvents = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) setIsOpen(false);
    };
    if (isOpen) document.addEventListener("mousedown", handleEvents);
    return () => document.removeEventListener("mousedown", handleEvents);
  }, [isOpen]);

  const selectedOption = options.find(opt => opt.value === value);

  // Helper to get text/icon color for the button
  const getActiveStyles = () => {
    if (value === 'GREEN') return 'text-green-500 border-green-200 bg-green-50/30';
    if (value === 'YELLOW') return 'text-amber-500 border-amber-200 bg-amber-50/30';
    if (value === 'RED') return 'text-red-500 border-red-200 bg-red-50/30';
    if (value === 'EXPIRY') return 'text-brand border-brand/20 bg-brand/5';
    return 'text-slate-400 border-slate-100 bg-white/80';
  };

  const statusColors = {
    GREEN: 'text-green-500',
    YELLOW: 'text-amber-500',
    RED: 'text-red-500',
    ALL: 'text-slate-500',
    LATEST: 'text-slate-500',
    EXPIRY: 'text-brand'
  };

  const activeStyles = getActiveStyles();

  return (
    <div className="relative inline-block text-left" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center justify-start gap-1 sm:gap-2 px-1.5 sm:px-4 py-2 rounded-xl border transition-all duration-300 
          ${isOpen ? 'bg-white border-brand shadow-md' : activeStyles + ' shadow-sm'} 
          max-w-[95px] sm:max-w-none`}
      >
        {Icon && <Icon size={14} className={isOpen ? 'text-brand' : (value !== 'ALL' && value !== 'LATEST' ? 'currentColor' : 'text-slate-400')} />}

        <span className="hidden min-[321px]:block text-tiny font-black uppercase tracking-tight sm:tracking-widest text-left truncate flex-1">
          {selectedOption ? selectedOption.label : label}
        </span>
        <ChevronDown size={10} className={`transition-transform duration-300 ${isOpen ? 'rotate-180 text-brand' : 'text-slate-400'}`} />
      </button>

      {/* DROPDOWN MENU */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-40 sm:w-48 z-[40] origin-top-right bg-white/95 backdrop-blur-md border border-slate-100 rounded-[1.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.15)] overflow-hidden animate-in fade-in zoom-in-95 duration-200">
          <div className="py-2">
            {options.map((option) => (
              <button
                key={option.value}
                onClick={() => { onChange(option.value); setIsOpen(false); }}
                className={`w-full text-left px-5 py-3 text-regular font-black uppercase tracking-widest transition-colors 
                  ${value === option.value ? statusColors[option.value] : `hover:bg-slate-50 ${statusColors[option.value] || 'text-slate-900'}`}`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export const VaultFilters = ({ statusFilter, setStatusFilter, sortOrder, setSortOrder }) => {
  return (
    <div className="flex flex-row items-center justify-end gap-1 sm:gap-2 flex-nowrap flex-1">
      <FilterDropdown
        icon={Filter}
        value={statusFilter}
        onChange={setStatusFilter}
        label="Status"
        options={[
          { value: 'ALL', label: 'Status' },
          { value: 'GREEN', label: 'Safe' },
          { value: 'YELLOW', label: 'Warn' },
          { value: 'RED', label: 'Risk' },
        ]}
      />
      <FilterDropdown
        icon={SortDesc}
        value={sortOrder}
        onChange={setSortOrder}
        label="Sort"
        options={[
          { value: 'LATEST', label: 'Latest' },
          { value: 'EXPIRY', label: 'Expiry' },
        ]}
      />
    </div>
  );
};