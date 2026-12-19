<<<<<<< HEAD
import { useState, useMemo, useEffect } from 'react';
=======
import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import useDebounce from '../hooks/useDebounce.js';
>>>>>>> 8e978b9 (Add devtrack phase 4 project)
import useFetch from '../hooks/useFetch.js';
import FetchStatus from '../components/FetchStatus.jsx';
import JobCard from '../components/JobCard.jsx';
import Button from '../components/Button.jsx';
import { useApp } from '../context/AppContext.jsx';
import { JOB_TYPES, LEVELS } from '../utils/helpers.js';

const BANDS = [
  { key: 'low', label: 'Under $110k', test: (j) => j.salaryMin < 110 },
  { key: 'mid', label: '$110k - $140k', test: (j) => j.salaryMin >= 110 && j.salaryMin < 140 },
  { key: 'high', label: '$140k+', test: (j) => j.salaryMin >= 140 },
];
const PER_PAGE = 6;

export default function Jobs() {
  const { savedIds, toggleSaved } = useApp();
  const { data, loading, error, retry } = useFetch('/api/jobs');
  const jobs = useMemo(() => data ?? [], [data]);
<<<<<<< HEAD
  const [location, setLocation] = useState('all');
  const [remoteOnly, setRemoteOnly] = useState(false);
  const [query, setQuery] = useState('');
  const [types, setTypes] = useState([]);
  const [levels, setLevels] = useState([]);
  const [bands, setBands] = useState([]);
  const [sort, setSort] = useState('relevant');
  const [page, setPage] = useState(1);

  // Go back to page 1 whenever the filters change.
  useEffect(() => setPage(1), [query, types, levels, bands, sort, location, remoteOnly]);
=======
  // Search, filters, sort and page are saved in the URL.
  const [params, setParams] = useSearchParams();
  const setParam = (key, value) => setParams((old) => {
    const next = new URLSearchParams(old);
    if (value) next.set(key, value); else next.delete(key);
    if (key !== 'page') next.delete('page'); // a new filter starts at page 1
    return next;
  }, { replace: true });
  const getList = (key) => params.get(key)?.split(',') ?? [];

  const query = params.get('q') ?? '';
  const search = useDebounce(query);
  const types = getList('type');
  const levels = getList('level');
  const bands = getList('salary');
  const sort = params.get('sort') ?? 'relevant';
  const location = params.get('location') ?? 'all';
  const remoteOnly = params.get('remote') === '1';
  const page = Number(params.get('page')) || 1;

  const setQuery = (v) => setParam('q', v);
  const setTypes = (v) => setParam('type', v.join(','));
  const setLevels = (v) => setParam('level', v.join(','));
  const setBands = (v) => setParam('salary', v.join(','));
  const setSort = (v) => setParam('sort', v);
  const setLocation = (v) => setParam('location', v === 'all' ? '' : v);
  const setRemoteOnly = (v) => setParam('remote', v ? '1' : '');
  const setPage = (v) => setParam('page', String(v));
>>>>>>> 8e978b9 (Add devtrack phase 4 project)

  const toggle = (list, setList, v) => setList(list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

  const results = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = jobs.filter((j) => {
      const text = `${j.title} ${j.company} ${j.location} ${j.skills.join(' ')}`.toLowerCase();
      if (location !== 'all' && j.location !== location) return false;
      if (remoteOnly && j.type !== 'Remote' && !/remote/i.test(j.location)) return false;
      return (!q || text.includes(q)) && (!types.length || types.includes(j.type)) && (!levels.length || levels.includes(j.level)) &&
        (!bands.length || BANDS.some((b) => bands.includes(b.key) && b.test(j)));
    });
    if (sort === 'newest') list.sort((a, b) => a.postedDaysAgo - b.postedDaysAgo);
    if (sort === 'oldest') list.sort((a, b) => b.postedDaysAgo - a.postedDaysAgo);
    return list;
<<<<<<< HEAD
  }, [jobs, query, types, levels, bands, sort, location, remoteOnly]);

  const totalPages = Math.max(1, Math.ceil(results.length / PER_PAGE));
  const shown = results.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  const clearAll = () => { setQuery(''); setTypes([]); setLevels([]); setBands([]); setSort('relevant'); setLocation('all'); setRemoteOnly(false); };
=======
  }, [jobs, search, params]);

  const totalPages = Math.max(1, Math.ceil(results.length / PER_PAGE));
  const shown = results.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  const clearAll = () => setParams({}, { replace: true });
>>>>>>> 8e978b9 (Add devtrack phase 4 project)

  const group = (title, items, selected, setSelected, border) => (
    <div className={`space-y-2 ${border ? 'border-t border-slate-100 pt-4' : ''}`}>
      <h3 className="text-xs font-bold text-slate-700">{title}</h3>
      {items.map(({ key, label, count }) => (
        <label key={key} className="flex items-center justify-between text-xs text-slate-600 cursor-pointer">
          <span className="flex items-center gap-2"><input type="checkbox" className="accent-emerald-600" checked={selected.includes(key)} onChange={() => toggle(selected, setSelected, key)} /> {label}</span>
          <span className="text-slate-500">{count}</span>
        </label>
      ))}
    </div>
  );

  return (
    <>
      <div>
        <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">Curated for you</span>
        <h1 className="text-3xl font-bold text-slate-900 mt-1">Find Developer Jobs</h1>
      </div>
      <div className="bg-white p-2 rounded-2xl border border-slate-200 shadow-sm">
        <input type="search" aria-label="Search jobs" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search role, skill, company or location..." className="w-full text-sm outline-none bg-transparent px-4 py-2.5" />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <aside className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-6 h-fit">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h2 className="font-bold text-slate-900 text-sm">Filters</h2>
            <button onClick={clearAll} className="text-xs text-slate-500 hover:text-slate-700">Clear all</button>
          </div>
          <label className="flex items-center gap-2 text-xs text-slate-600">
            <input type="checkbox" className="accent-emerald-600" checked={remoteOnly} onChange={(e) => setRemoteOnly(e.target.checked)} /> Remote only
          </label>
          <label className="block text-xs font-bold text-slate-700">Location
            <select value={location} onChange={(e) => setLocation(e.target.value)} className="mt-2 w-full border border-slate-200 rounded-lg p-2 text-xs font-normal bg-white">
              <option value="all">All locations</option>
              {[...new Set(jobs.map((j) => j.location))].sort().map((l) => <option key={l} value={l}>{l}</option>)}
            </select>
          </label>
          {group('Job type', JOB_TYPES.map((t) => ({ key: t, label: t, count: jobs.filter((j) => j.type === t).length })), types, setTypes)}
          {group('Experience level', LEVELS.map((l) => ({ key: l, label: l, count: jobs.filter((j) => j.level === l).length })), levels, setLevels, true)}
          {group('Salary range', BANDS.map((b) => ({ key: b.key, label: b.label, count: jobs.filter(b.test).length })), bands, setBands, true)}
        </aside>
        <div className="lg:col-span-3 space-y-4">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>{data && <><b>{results.length} jobs</b> matching your search</>}</span>
            <select aria-label="Sort jobs" value={sort} onChange={(e) => setSort(e.target.value)} className="bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-700 focus:outline-none focus:border-emerald-500">
              <option value="relevant">Most relevant</option>
              <option value="newest">Newest</option>
              <option value="oldest">Oldest</option>
            </select>
          </div>
          {loading || error ? <FetchStatus loading={loading} onRetry={retry} /> : results.length === 0 ? (
            <p className="bg-white border border-slate-200 rounded-2xl p-8 text-center text-sm text-slate-500">No jobs match your filters. Try removing a filter.</p>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {shown.map((job) => <JobCard key={job.id} job={job} saved={savedIds.includes(job.id)} onToggleSave={toggleSaved} />)}
              </div>
              {totalPages > 1 && (
                <nav aria-label="Pagination" className="flex items-center justify-center gap-4 pt-2">
                  <Button variant="secondary" disabled={page === 1} onClick={() => setPage(page - 1)} className="disabled:opacity-50">Previous</Button>
                  <span className="text-sm text-slate-600">Page {page} of {totalPages}</span>
                  <Button variant="secondary" disabled={page === totalPages} onClick={() => setPage(page + 1)} className="disabled:opacity-50">Next</Button>
                </nav>
              )}
            </>
          )}
        </div>
      </div>
    </>
  );
}
