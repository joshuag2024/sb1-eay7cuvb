import React from 'react';
import { Search, Filter } from 'lucide-react';
import { useDebouncedSearch } from '../../hooks/useDebouncedSearch';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  onFilterClick: () => void;
  placeholder?: string;
  debounceDelay?: number;
}

export function SearchBar({ 
  value, 
  onChange, 
  onFilterClick, 
  placeholder = "Search deals, users, or topics...",
  debounceDelay = 300
}: SearchBarProps) {
  const { value: searchValue, debouncedValue, updateValue, isDebouncing } = useDebouncedSearch(value, debounceDelay);

  // Update parent when debounced value changes
  React.useEffect(() => {
    if (debouncedValue !== value) {
      onChange(debouncedValue);
    }
  }, [debouncedValue, onChange, value]);

  return (
    <div className="relative max-w-2xl mx-auto">
      <input
        type="text"
        value={searchValue}
        onChange={(e) => updateValue(e.target.value)}
        placeholder={placeholder}
        className={`w-full pl-10 pr-10 py-3 border rounded-lg bg-white shadow-sm focus:ring-2 focus:ring-accent-500 focus:border-accent-500 ${
          isDebouncing ? 'border-accent-200' : ''
        }`}
      />
      <Search className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 ${
        isDebouncing ? 'text-accent-500 animate-pulse' : 'text-primary-400'
      }`} />
      <button
        onClick={onFilterClick}
        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-primary-400 hover:text-accent-500 transition-colors"
      >
        <Filter className="w-5 h-5" />
      </button>
    </div>
  );
}