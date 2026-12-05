import Button from '../components/Button.jsx';

const stats = [['500+', 'Verified Tech Companies'], ['100%', 'Developer Focused Jobs'], ['Kanban', 'Application Board Included']];

export default function Home() {
  return (
    <div className="py-8 sm:py-12 text-center space-y-8">
      <span className="inline-block text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-200">Built for Software Engineers</span>
      <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 tracking-tight max-w-3xl mx-auto leading-tight">
        Track your job search and land your next <span className="text-emerald-700">developer role</span>.
      </h1>
      <p className="text-base text-slate-600 max-w-2xl mx-auto">DevTrack helps you organize job applications, manage interviews, and find curated tech roles all in one place.</p>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
        <Button to="/jobs" className="w-full sm:w-auto px-8 py-3">Explore Jobs &rarr;</Button>
        <Button to="/tracker" variant="secondary" className="w-full sm:w-auto px-8 py-3">View Tracker</Button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto pt-12 text-left">
        {stats.map(([big, small]) => (
          <div key={big} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="text-2xl font-bold text-slate-900">{big}</h3>
            <p className="text-xs text-slate-500 mt-1">{small}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
