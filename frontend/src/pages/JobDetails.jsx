import { Link, useParams, useNavigate } from 'react-router-dom';
import useFetch from '../hooks/useFetch.js';
import FetchStatus from '../components/FetchStatus.jsx';
import CompanyLogo from '../components/CompanyLogo.jsx';
import Button from '../components/Button.jsx';
import NotFound from './NotFound.jsx';
import { useApp } from '../context/AppContext.jsx';

export default function JobDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, applications, savedIds, toggleSaved } = useApp();
  const { data: job, loading, error, retry } = useFetch(`/api/jobs/${encodeURIComponent(id)}`);
  if (error?.status === 404) return <NotFound />;
  if (loading || error) return <FetchStatus loading={loading} onRetry={retry} />;
  if (!job) return <NotFound />;

  const saved = savedIds.includes(job.id);
  const tracked = applications.some((a) => a.company === job.company && a.title === job.title);
  // Opens the Add Application form with this job's details already filled in.
  const addToTracker = () => {
    if (!user) return navigate('/login', { state: { from: `/jobs/${job.id}` } });
    navigate('/tracker/new', {
      state: { prefill: { title: job.title, company: job.company, type: job.type, salary: `$${job.salaryMin}k - $${job.salaryMax}k`, status: 'saved' } },
    });
  };
  const overview = [['Salary Range', `$${job.salaryMin}k – $${job.salaryMax}k / yr`], ['Employment Type', job.type], ['Experience Level', job.level], ['Location', job.location], ['Posted', `${job.postedDaysAgo} days ago`]];
  const section = (title, items) => (
    <div>
      <h2 className="text-lg font-bold text-slate-900 mb-3">{title}</h2>
      <ul className="list-disc list-inside text-sm text-slate-600 space-y-2">{items.map((t) => <li key={t}>{t}</li>)}</ul>
    </div>
  );

  return (
    <>
      <Link to="/jobs" className="text-xs text-slate-500 hover:text-emerald-700 font-medium inline-block">&larr; Back to all jobs</Link>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <CompanyLogo name={job.company} size="w-14 h-14 rounded-2xl text-xl" />
                <div>
                  <h1 className="text-2xl font-bold text-slate-900">{job.title}</h1>
                  <p className="text-sm text-slate-500">{job.company} · {job.location}</p>
                </div>
              </div>
              <Button onClick={addToTracker} disabled={tracked} className="px-6 py-3 disabled:opacity-60">{tracked ? 'In your tracker ✓' : 'Add to Tracker'}</Button>
            </div>
            <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-100">
              {job.skills.map((s) => <span key={s} className="bg-slate-100 text-slate-700 text-xs font-medium px-3 py-1.5 rounded-lg">{s}</span>)}
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
            <div>
              <h2 className="text-lg font-bold text-slate-900 mb-3">About the Role</h2>
              <p className="text-sm text-slate-600 leading-relaxed">{job.description}</p>
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900 mb-3">About {job.company}</h2>
              <p className="text-sm text-slate-600 leading-relaxed">{job.about}</p>
            </div>
            {section('Responsibilities', job.responsibilities)}
            {section('Requirements', job.requirements)}
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4 h-fit">
          <h2 className="font-bold text-slate-900 text-base border-b border-slate-100 pb-3">Job Overview</h2>
          <div className="space-y-3 text-sm">
            {overview.map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4"><span className="text-slate-500">{k}:</span><span className="font-semibold text-slate-900 text-right">{v}</span></div>
            ))}
          </div>
          <button onClick={() => toggleSaved(job.id)} className="w-full border border-slate-200 hover:border-emerald-500 text-slate-700 hover:text-emerald-700 py-2.5 rounded-xl text-xs font-semibold transition-colors">
            {saved ? '♥ Saved' : '♡ Bookmark Job'}
          </button>
        </div>
      </div>
    </>
  );
}
