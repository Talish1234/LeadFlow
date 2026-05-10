import { useState } from 'react';
import { UserPlus, Phone, Radio } from 'lucide-react';
import toast from 'react-hot-toast';
import { createLead } from '../api/leads';

const INITIAL = { name: '', phone: '', source: 'Call' };

export default function AddLeadForm({ onAdded }) {
  const [form, setForm] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name.trim() || form.name.trim().length < 2)
      e.name = 'Name must be at least 2 characters';
    if (!form.phone.trim() || !/^[+\d\s\-()]{7,20}$/.test(form.phone.trim()))
      e.phone = 'Enter a valid phone number';
    if (!['Call', 'WhatsApp', 'Field'].includes(form.source))
      e.source = 'Select a valid source';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      const { data } = await createLead(form);
      onAdded(data);
      setForm(INITIAL);
      toast.success('Lead added!');
    } catch (err) {
      const msg = err.response?.data?.errors?.[0]?.msg || 'Failed to add lead';
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card p-6 animate-scale-in">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-8 h-8 bg-blue-500/15 rounded-lg flex items-center justify-center">
          <UserPlus size={16} className="text-blue-400" />
        </div>
        <h2 className="font-display font-semibold text-lg text-slate-50">Add New Lead</h2>
      </div>

      <div className="space-y-4">
        {/* Name */}
        <div>
          <label className="block text-xs font-mono text-slate-400 mb-1.5 tracking-wider uppercase">
            Full Name
          </label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="e.g. Raj Sharma"
            className={`input-field ${errors.name ? 'border-rose-500/60 focus:ring-rose-500/30' : ''}`}
          />
          {errors.name && <p className="text-rose-400 text-xs mt-1.5 font-mono">{errors.name}</p>}
        </div>

        {/* Phone */}
        <div>
          <label className="block text-xs font-mono text-slate-400 mb-1.5 tracking-wider uppercase">
            Phone Number
          </label>
          <div className="relative">
            <Phone size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="+91 98765 43210"
              className={`input-field pl-9 ${errors.phone ? 'border-rose-500/60 focus:ring-rose-500/30' : ''}`}
            />
          </div>
          {errors.phone && <p className="text-rose-400 text-xs mt-1.5 font-mono">{errors.phone}</p>}
        </div>

        {/* Source */}
        <div>
          <label className="block text-xs font-mono text-slate-400 mb-1.5 tracking-wider uppercase">
            Lead Source
          </label>
          <div className="grid grid-cols-3 gap-2">
            {['Call', 'WhatsApp', 'Field'].map((src) => (
              <button
                key={src}
                type="button"
                onClick={() => { setForm((p) => ({ ...p, source: src })); if (errors.source) setErrors((p) => ({ ...p, source: '' })); }}
                className={`py-2 px-3 rounded-xl text-sm font-body font-medium transition-all duration-150 border
                  ${form.source === src
                    ? 'bg-blue-500/20 border-blue-500/50 text-blue-300'
                    : 'bg-slate-800/50 border-slate-700/50 text-slate-400 hover:border-slate-500'
                  }`}
              >
                {src}
              </button>
            ))}
          </div>
          {errors.source && <p className="text-rose-400 text-xs mt-1.5 font-mono">{errors.source}</p>}
        </div>

        <button
          onClick={handleSubmit}
          disabled={loading}
          className="btn-primary w-full mt-2 flex items-center justify-center gap-2"
        >
          {loading ? (
            <span className="w-4 h-4 border-2 border-slate-950/30 border-t-slate-950 rounded-full animate-spin" />
          ) : (
            <UserPlus size={16} />
          )}
          {loading ? 'Adding...' : 'Add Lead'}
        </button>
      </div>
    </div>
  );
}
