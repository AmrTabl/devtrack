export default function CompanyLogo({ name, size = 'w-10 h-10 rounded-2xl text-sm' }) {
  return (
    <div className={`${size} bg-slate-900 text-white flex items-center justify-center font-bold shrink-0`}>
      {name.charAt(0).toUpperCase()}
    </div>
  );
}
