import { Search, X } from 'lucide-react';

const STATUSES = ['', 'Interested', 'Not Interested', 'Converted'];
const SOURCES  = ['', 'Call', 'WhatsApp', 'Field'];

export default function SearchFilterBar({ search, status, source, onChange }) {
  return (
    <div className="flex flex-col sm:flex-row gap-2">
      {/* Search */}
      <div className="relative flex-1">
        <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
        <input
          value={search}
          onChange={(e) => onChange('search', e.target.value)}
          placeholder="Search by name or phone…"
          className="input-field pl-9 pr-8 text-sm"
        />
        {search && (
          <button
            onClick={() => onChange('search', '')}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
          >
            <X size={13} />
          </button>
        )}
      </div>

      {/* Status filter */}
      <select
        value={status}
        onChange={(e) => onChange('status', e.target.value)}
        className="input-field sm:w-40 text-sm"
      >
        <option value="">All Statuses</option>
        {STATUSES.filter(Boolean).map((s) => <option key={s} value={s}>{s}</option>)}
      </select>

      {/* Source filter */}
      <select
        value={source}
        onChange={(e) => onChange('source', e.target.value)}
        className="input-field sm:w-36 text-sm"
      >
        <option value="">All Sources</option>
        {SOURCES.filter(Boolean).map((s) => <option key={s} value={s}>{s}</option>)}
      </select>
    </div>
  );
}
