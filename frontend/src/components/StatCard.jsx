export default function StatCard({ label, value, note, noteClass = 'text-slate-500', iconClass, icon }) {
  return (
    <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
      <div>
        <span className="text-xs text-slate-500 font-medium uppercase tracking-wider">{label}</span>
        <p className="text-2xl font-bold text-slate-900 mt-1">{value}</p>
        <span className={`text-xs font-medium mt-1 inline-block ${noteClass}`}>{note}</span>
      </div>
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl ${iconClass}`}>{icon}</div>
    </div>
  );
}
