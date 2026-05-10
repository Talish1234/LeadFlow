import { Phone, MessageCircle, MapPin } from 'lucide-react';

const SOURCE_CONFIG = {
  'Call':      { icon: Phone,         color: 'text-sky-400',    bg: 'bg-sky-500/10  border-sky-500/20'  },
  'WhatsApp':  { icon: MessageCircle, color: 'text-emerald-400', bg: 'bg-emerald-500/10 border-emerald-500/20' },
  'Field':     { icon: MapPin,        color: 'text-blue-400',  bg: 'bg-blue-500/10 border-blue-500/20' },
};

export default function SourceBadge({ source }) {
  const cfg = SOURCE_CONFIG[source] || SOURCE_CONFIG['Call'];
  const Icon = cfg.icon;
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-mono font-medium border ${cfg.bg} ${cfg.color}`}>
      <Icon size={11} />
      {source}
    </span>
  );
}
