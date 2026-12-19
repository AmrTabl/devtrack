import { memo } from 'react';
import { Link } from 'react-router-dom';
import CompanyLogo from './CompanyLogo.jsx';

function JobCard({ job, saved, onToggleSave }) {
  return (
    <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3 hover:border-emerald-500 transition-all">
      <div className="flex justify-between items-start">
        <CompanyLogo name={job.company} />
        <button onClick={() => onToggleSave(job.id)} aria-label={saved ? 'Remove from saved' : 'Save job'} className={`text-xl leading-none ${saved ? 'text-rose-500' : 'text-slate-500 hover:text-rose-500'}`}>
          {saved ? '♥' : '♡'}
        </button>
      </div>
      <div>
        <span className="text-xs text-slate-500">{job.company} &bull; {job.location}</span>
        <h3 className="font-bold text-slate-900 text-base">{job.title}</h3>
        <p className="text-xs font-semibold text-slate-700 mt-1">${job.salaryMin}k - ${job.salaryMax}k <span className="text-slate-500 font-normal">/ year</span></p>
      </div>
      <div className="flex items-center gap-2 text-xs flex-wrap">
        <span className="bg-emerald-50 text-emerald-800 px-2 py-0.5 rounded font-medium">{job.type}</span>
        {job.skills.slice(0, 2).map((s) => (
          <span key={s} className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded">{s}</span>
        ))}
      </div>
      <div className="flex justify-between items-center border-t border-slate-100 pt-3 text-xs">
        <span className="text-slate-500">Posted {job.postedDaysAgo}d ago</span>
        <Link to={`/jobs/${job.id}`} className="text-emerald-700 font-semibold hover:underline">View Details &rarr;</Link>
      </div>
    </div>
  );
}

// Re-render a card only when its own props change.
export default memo(JobCard);
