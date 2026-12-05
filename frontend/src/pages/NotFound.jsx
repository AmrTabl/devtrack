import Button from '../components/Button.jsx';

export default function NotFound() {
  return (
    <div className="text-center py-20 space-y-4">
      <p className="text-6xl font-bold text-emerald-700">404</p>
      <h1 className="text-2xl font-bold text-slate-900">Page not found</h1>
      <p className="text-sm text-slate-500">The page you are looking for does not exist or was moved.</p>
      <Button to="/">Back to Home</Button>
    </div>
  );
}
