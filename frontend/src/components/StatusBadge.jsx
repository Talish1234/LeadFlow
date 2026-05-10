const STATUS_CONFIG = {
  'Interested':     { dot: 'bg-blue-400',   text: 'text-blue-300',   bg: 'bg-blue-500/10  border-blue-500/20' },
  'Not Interested': { dot: 'bg-rose-400',    text: 'text-rose-300',    bg: 'bg-rose-500/10   border-rose-500/20'  },
  'Converted':      { dot: 'bg-emerald-400', text: 'text-emerald-300', bg: 'bg-emerald-500/10 border-emerald-500/20' },
};

export default function StatusBadge({ status }) {
  const cfg = STATUS_CONFIG[status] || STATUS_CONFIG['Interested'];
  return (
    <span className={`status-badge border ${cfg.bg} ${cfg.text}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot} animate-pulse`} />
      {status}
    </span>
  );
}
