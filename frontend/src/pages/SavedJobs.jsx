import { Link } from 'react-router-dom';
import useFetch from '../hooks/useFetch.js';
import FetchStatus from '../components/FetchStatus.jsx';
import CompanyLogo from '../components/CompanyLogo.jsx';
import Button from '../components/Button.jsx';
import { useApp } from '../context/AppContext.jsx';

export default function SavedJobs() {
  const { savedIds, toggleSaved } = useApp();
  const { data, loading, error, retry } = useFetch('/api/jobs');
  const jobs = data ?? [];
  const saved = jobs.filter((j) => savedIds.includes(j.id));
  if (loading || error) return <FetchStatus loading={loading} onRetry={retry} />;
  return (
    <>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">Saved Jobs</h1>
          <p className="text-sm text-slate-500 mt-1">Jobs you bookmarked for later. Open one to add it to your tracker.</p>
        </div>
        <span className="text-xs bg-slate-200 text-slate-700 font-bold px-3 py-1.5 rounded-full w-fit">{saved.length} Jobs Saved</span>
      </div>
      {saved.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center space-y-3">
          <p className="text-sm text-slate-500">You haven't saved any jobs yet.</p>
          <Button to="/jobs">Browse Jobs</Button>
        </div>
      ) : (
        <div className="space-y-4">
          {saved.map((job) => (
            <div key={job.id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:border-emerald-300 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex gap-4 items-center">
                <CompanyLogo name={job.company} size="w-12 h-12 rounded-xl text-lg" />
                <div>
                  <span className="text-xs text-slate-500">{job.company} · {job.location}</span>
                  <h3 className="font-bold text-slate-900 text-lg"><Link to={`/jobs/${job.id}`} className="hover:text-emerald-700">{job.title}</Link></h3>
                  <div className="flex flex-wrap items-center gap-2 mt-2">
                    <span className="text-xs font-bold text-slate-900">${job.salaryMin}k–${job.salaryMax}k <span className="text-slate-500 font-normal">/ yr</span></span>
                    {job.skills.slice(0, 2).map((s) => <span key={s} className="text-xs bg-slate-100 text-slate-600 px-2.5 py-0.5 rounded-md font-medium">{s}</span>)}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3 justify-end pt-3 sm:pt-0 border-t sm:border-t-0 border-slate-100">
                <button onClick={() => toggleSaved(job.id)} className="px-3 py-2 text-xs text-slate-500 hover:text-red-500 hover:bg-red-50 rounded-xl">Remove</button>
                <Button to={`/jobs/${job.id}`} className="text-xs">View Details</Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
