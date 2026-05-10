import { Users, TrendingUp, XCircle, CheckCircle2 } from 'lucide-react';

const STAT_CARDS = [
  { key: 'total',        label: 'Total Leads',    Icon: Users,        color: 'text-sky-400',     ring: 'ring-sky-500/20',     bg: 'bg-sky-500/10' },
  { key: 'interested',   label: 'Interested',     Icon: TrendingUp,   color: 'text-blue-400',   ring: 'ring-blue-500/20',   bg: 'bg-blue-500/10' },
  { key: 'converted',   label: 'Converted',      Icon: CheckCircle2, color: 'text-emerald-400', ring: 'ring-emerald-500/20', bg: 'bg-emerald-500/10' },
  { key: 'not_interested', label: 'Not Interested', Icon: XCircle,    color: 'text-rose-400',    ring: 'ring-rose-500/20',    bg: 'bg-rose-500/10' },
];

export default function StatsBar({ stats }) {
  if (!stats) return null;

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      {STAT_CARDS.map(({ key, label, Icon, color, ring, bg }) => (
        <div key={key} className={`card p-4 flex items-center gap-3 ring-1 ${ring} animate-fade-in`}>
          <div className={`w-9 h-9 rounded-xl ${bg} flex items-center justify-center shrslate-0`}>
            <Icon size={18} className={color} />
          </div>
          <div>
            <p className="text-2xl font-display font-bold text-slate-50 leading-none">
              {stats[key] ?? 0}
            </p>
            <p className="text-xs text-slate-500 font-mono mt-0.5">{label}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
