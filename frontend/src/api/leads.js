import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  headers: { 'Content-Type': 'application/json' },
});

// ── Leads ──────────────────────────────────────────────────────────────────────

export const getLeads = (params = {}) =>
  api.get('/leads', { params }).then((r) => r.data);

export const getStats = () =>
  api.get('/leads/stats').then((r) => r.data);

export const createLead = (data) =>
  api.post('/leads', data).then((r) => r.data);

export const updateLeadStatus = (id, status) =>
  api.patch(`/leads/${id}/status`, { status }).then((r) => r.data);

export const deleteLead = (id) =>
  api.delete(`/leads/${id}`).then((r) => r.data);

export default api;
