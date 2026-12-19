import Button from './Button.jsx';

export default function FetchStatus({ loading, onRetry }) {
  if (loading) return <p role="status" className="p-8 text-center text-sm text-slate-500 animate-pulse">Loading...</p>;
  return (
    <div role="alert" className="bg-white border border-rose-200 rounded-2xl p-8 text-center space-y-3">
      <p className="text-sm text-rose-700">Could not load data. Check that the mock API is running.</p>
      <Button type="button" onClick={onRetry}>Retry</Button>
    </div>
  );
}
