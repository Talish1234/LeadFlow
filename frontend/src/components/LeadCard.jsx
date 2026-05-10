import { Trash2, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import StatusBadge from './StatusBadge';
import SourceBadge from './SourceBadge';

const STATUSES = ['Interested', 'Not Interested', 'Converted'];

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('en-IN', {
    day: '2-digit', month: 'short', year: 'numeric',
  });
}

export default function LeadCard({ lead, onStatusChange, onDelete }) {
  const [statusOpen, setStatusOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const handleStatusSelect = async (status) => {
    setStatusOpen(false);
    if (status !== lead.status) await onStatusChange(lead.id, status);
  };

  const handleDelete = async () => {
    if (!confirm(`Delete lead "${lead.name}"?`)) return;
    setDeleting(true);
    await onDelete(lead.id);
    setDeleting(false);
  };

  return (
    <div className="card p-4 hover:border-slate-700 transition-all duration-200 animate-slide-in group">
      <div className="flex items-start justify-between gap-3">
        {/* Avatar + info */}
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500/30 to-blue-700/20 border border-blue-500/20 flex items-center justify-center shrslate-0 mt-0.5">
            <span className="text-blue-300 font-display font-bold text-sm">
              {lead.name.charAt(0).toUpperCase()}
            </span>
          </div>
          <div>
            <h3 className="font-display font-semibold text-slate-50 text-sm leading-snug">{lead.name}</h3>
            <p className="text-slate-400 font-mono text-xs mt-0.5">{lead.phone}</p>
          </div>
        </div>

        {/* Delete */}
        <button
          onClick={handleDelete}
          disabled={deleting}
          className="opacity-0 group-hover:opacity-100 p-1.5 rounded-lg hover:bg-rose-500/15 text-slate-500 hover:text-rose-400 transition-all duration-150"
        >
          {deleting
            ? <span className="w-3.5 h-3.5 border border-rose-400/50 border-t-rose-400 rounded-full animate-spin block" />
            : <Trash2 size={14} />}
        </button>
      </div>

      {/* Badges */}
      <div className="flex items-center gap-2 mt-3 flex-wrap">
        <SourceBadge source={lead.source} />
        <StatusBadge status={lead.status} />
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-800/60">
        <span className="text-slate-600 font-mono text-xs">{formatDate(lead.created_at)}</span>

        {/* Status dropdown */}
        <div className="relative">
          <button
            onClick={() => setStatusOpen((o) => !o)}
            className="flex items-center gap-1 text-xs text-slate-400 hover:text-slate-200 font-mono transition-colors"
          >
            Change status <ChevronDown size={11} className={`transition-transform ${statusOpen ? 'rotate-180' : ''}`} />
          </button>
          {statusOpen && (
            <div className="absolute right-0 bottom-7 bg-slate-800 border border-slate-700 rounded-xl shadow-2xl z-10 min-w-[150px] py-1 animate-scale-in">
              {STATUSES.map((s) => (
                <button
                  key={s}
                  onClick={() => handleStatusSelect(s)}
                  className={`w-full text-left px-3 py-2 text-xs font-mono hover:bg-slate-700/60 transition-colors
                    ${s === lead.status ? 'text-blue-400' : 'text-slate-300'}`}
                >
                  {s === lead.status && '✓ '}{s}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
