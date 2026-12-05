export default function InputField({ label, id, error, as = 'input', rightLabel, className = '', ...props }) {
  const Tag = as;
  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <label htmlFor={id} className="block text-xs font-semibold text-slate-700 uppercase tracking-wider">{label}</label>
        {rightLabel}
      </div>
      <Tag
        id={id}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`w-full px-4 py-3 bg-slate-50 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:bg-white ${
          error ? 'border-red-400 focus:ring-red-400' : 'border-slate-200 focus:ring-emerald-500'
        } ${className}`}
        {...props}
      />
      {error && <p id={`${id}-error`} role="alert" className="text-xs text-red-600 mt-1">{error}</p>}
    </div>
  );
}
