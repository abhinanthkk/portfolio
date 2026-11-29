interface FilterBarProps {
  issuers: string[];
  active: string;
  onChange: (v: string) => void;
}

export default function FilterBar({ issuers, active, onChange }: FilterBarProps) {
  return (
    <div className="seg" role="group" aria-label="Filter by issuer">
      <button type="button" onClick={() => onChange('')} aria-pressed={active === ''}>
        All issuers
      </button>
      {issuers.map((issuer) => (
        <button key={issuer} type="button" onClick={() => onChange(issuer)} aria-pressed={active === issuer}>
          {issuer}
        </button>
      ))}
    </div>
  );
}
