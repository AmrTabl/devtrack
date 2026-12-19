// `color` is used by the charts, the other classes by Tailwind.
export const STATUSES = [
  { key: 'saved', label: 'Saved', dot: 'bg-slate-400', badge: 'bg-slate-200 text-slate-700', color: '#64748b' },
  { key: 'applied', label: 'Applied', dot: 'bg-amber-500', badge: 'bg-amber-100 text-amber-800', color: '#d97706' },
  { key: 'screening', label: 'Screening', dot: 'bg-violet-500', badge: 'bg-violet-100 text-violet-700', color: '#7c3aed' },
  { key: 'interview', label: 'Interviewing', dot: 'bg-blue-500', badge: 'bg-blue-100 text-blue-700', color: '#2563eb' },
  { key: 'offer', label: 'Offer', dot: 'bg-emerald-500', badge: 'bg-emerald-100 text-emerald-700', color: '#059669' },
  { key: 'rejected', label: 'Rejected', dot: 'bg-orange-500', badge: 'bg-orange-100 text-orange-800', color: '#ea580c' },
  { key: 'closed', label: 'Closed', dot: 'bg-rose-500', badge: 'bg-rose-100 text-rose-700', color: '#e11d48' },
];

export const JOB_TYPES = ['Full-time', 'Remote', 'Internship', 'Contract'];
export const TYPE_COLORS = { 'Full-time': '#059669', Remote: '#2563eb', Internship: '#d97706', Contract: '#7c3aed' };
export const LEVELS = ['Junior', 'Mid', 'Senior'];

export const todayISO = () => new Date().toISOString().slice(0, 10);

export const timeAgo = (ts) => {
  const d = Math.floor((Date.now() - ts) / 864e5);
  return d <= 0 ? 'today' : `${d}d ago`;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const isEmail = (v) => EMAIL_RE.test(v.trim());
export const isUrl = (v) => { try { return /^https?:$/.test(new URL(v).protocol); } catch { return false; } };
export const hasErrors = (errors) => Object.keys(errors).length > 0;

// Download the applications as a CSV file.
export const downloadCsv = (applications) => {
  const label = (key) => STATUSES.find((s) => s.key === key)?.label || key;
  const header = ['Title', 'Company', 'Type', 'Status', 'Salary', 'Applied date', 'Contact email', 'Follow-up date', 'URL', 'Notes'];
  const rows = applications.map((a) => [a.title, a.company, a.type, label(a.status), a.salary, a.appliedDate, a.contactEmail, a.followUpDate, a.url, a.notes]);
  const cell = (v) => {
    let s = String(v ?? '');
    if (/^[=+\-@]/.test(s)) s = `'${s}`; // stops spreadsheet formulas from running
    return `"${s.replace(/"/g, '""')}"`;
  };
  const csv = [header, ...rows].map((r) => r.map(cell).join(',')).join('\n');
  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = 'devtrack-applications.csv';
  a.click();
  URL.revokeObjectURL(url);
};
