import { useState, useEffect, useCallback } from 'react';
import { Toaster } from 'react-hot-toast';
import toast from 'react-hot-toast';
import { LayoutDashboard, RefreshCw } from 'lucide-react';

import { getLeads, getStats, updateLeadStatus, deleteLead } from './api/leads';
import AddLeadForm from './components/AddLeadForm';
import LeadCard from './components/LeadCard';
import StatsBar from './components/StatsBar';
import SearchFilterBar from './components/SearchFilterBar';

export default function App() {
  const [leads, setLeads]   = useState([]);
  const [stats, setStats]   = useState(null);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState({ search: '', status: '', source: '' });

  const fetchLeads = useCallback(async () => {
    setLoading(true);
    try {
      const [leadsRes, statsRes] = await Promise.all([
        getLeads(filters),
        getStats(),
      ]);
      setLeads(leadsRes.data);
      setStats(statsRes.data);
    } catch {
      toast.error('Failed to fetch leads');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => { fetchLeads(); }, [fetchLeads]);

  const handleFilterChange = (key, value) =>
    setFilters((prev) => ({ ...prev, [key]: value }));

  const handleAdded = (lead) => {
    setLeads((prev) => [lead, ...prev]);
    fetchLeads(); // refresh stats
  };

  const handleStatusChange = async (id, status) => {
    try {
      const { data } = await updateLeadStatus(id, status);
      setLeads((prev) => prev.map((l) => (l.id === id ? data : l)));
      fetchLeads(); // refresh stats
      toast.success(`Status → ${status}`);
    } catch {
      toast.error('Failed to update status');
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteLead(id);
      setLeads((prev) => prev.filter((l) => l.id !== id));
      fetchLeads(); // refresh stats
      toast.success('Lead removed');
    } catch {
      toast.error('Failed to delete lead');
    }
  };

  return (
    <div className="min-h-screen">
      <Toaster
        position="top-right"
        toastOptions={{
          style: { background: '#1c1710', color: '#e8e4db', border: '1px solid #3c3127', fontFamily: '"DM Sans", sans-serif', fontSize: '14px' },
          success: { iconTheme: { primary: '#f59e0b', secondary: '#1c1710' } },
          error: { iconTheme: { primary: '#f43f5e', secondary: '#1c1710' } },
        }}
      />

      {/* Header */}
      <header className="border-b border-slate-800/60 sticky top-0 z-20 bg-slate-950/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
              <LayoutDashboard size={16} className="text-slate-950" />
            </div>
            <div>
              <h1 className="font-display font-bold text-slate-50 text-lg leading-none">LeadFlow</h1>
              <p className="text-slate-500 text-xs font-mono mt-0.5">Mini CRM</p>
            </div>
          </div>
          <button
            onClick={fetchLeads}
            disabled={loading}
            className="btn-ghost flex items-center gap-2 text-sm"
          >
            <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
            Refresh
          </button>
        </div>
      </header>

      {/* Body */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
        {/* Stats */}
        <StatsBar stats={stats} />

        <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-8 items-start">
          {/* Sidebar: form */}
          <div className="lg:sticky lg:top-24">
            <AddLeadForm onAdded={handleAdded} />
          </div>

          {/* Main: leads list */}
          <div className="space-y-4">
            <SearchFilterBar
              search={filters.search}
              status={filters.status}
              source={filters.source}
              onChange={handleFilterChange}
            />

            {loading && leads.length === 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="card p-4 h-36 animate-pulse">
                    <div className="flex gap-3">
                      <div className="w-9 h-9 rounded-full bg-slate-800" />
                      <div className="flex-1 space-y-2 pt-1">
                        <div className="h-3 bg-slate-800 rounded w-2/3" />
                        <div className="h-2.5 bg-slate-800/60 rounded w-1/2" />
                      </div>
                    </div>
                    <div className="flex gap-2 mt-4">
                      <div className="h-5 w-16 bg-slate-800 rounded-full" />
                      <div className="h-5 w-20 bg-slate-800 rounded-full" />
                    </div>
                  </div>
                ))}
              </div>
            ) : leads.length === 0 ? (
              <div className="card p-12 text-center">
                <p className="text-slate-500 font-mono text-sm">No leads found.</p>
                <p className="text-slate-600 font-mono text-xs mt-1">Try changing your filters or add a new lead.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
                {leads.map((lead) => (
                  <LeadCard
                    key={lead.id}
                    lead={lead}
                    onStatusChange={handleStatusChange}
                    onDelete={handleDelete}
                  />
                ))}
              </div>
            )}

            {leads.length > 0 && (
              <p className="text-slate-600 font-mono text-xs text-center pt-2">
                Showing {leads.length} lead{leads.length !== 1 ? 's' : ''}
              </p>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
