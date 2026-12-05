import { Link } from 'react-router-dom';

const styles = {
  primary: 'bg-emerald-700 hover:bg-emerald-800 text-white shadow-sm',
  secondary: 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 shadow-sm',
  danger: 'bg-red-600 hover:bg-red-700 text-white shadow-sm',
};

export default function Button({ to, variant = 'primary', className = '', children, ...props }) {
  const cls = `inline-flex items-center justify-center gap-2 font-semibold text-sm px-5 py-2.5 rounded-xl transition-colors ${styles[variant]} ${className}`;
  return to ? (
    <Link to={to} className={cls} {...props}>{children}</Link>
  ) : (
    <button className={cls} {...props}>{children}</button>
  );
}
