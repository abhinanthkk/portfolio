import { X } from 'lucide-react';

interface SearchBarProps {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}

export default function SearchBar({ value, onChange, placeholder = 'Search by title, issuer or skill' }: SearchBarProps) {
  return (
    <div className="field search">
      <label htmlFor="cert-search">Search certificates</label>
      <div style={{ position: 'relative' }}>
        <input
          id="cert-search"
          type="search"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="input"
        />
        {value && (
          <button
            type="button"
            onClick={() => onChange('')}
            className="icon-btn search__clear"
            aria-label="Clear search"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );
}
