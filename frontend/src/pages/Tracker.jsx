import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/Button.jsx';
import { DndContext, PointerSensor, KeyboardSensor, useSensor, useSensors } from '@dnd-kit/core';
import { Column, DragCard } from '../components/DragAndDrop.jsx';
import Modal from '../components/Modal.jsx';
import CompanyLogo from '../components/CompanyLogo.jsx';
import { useApp } from '../context/AppContext.jsx';
import { STATUSES, timeAgo, downloadCsv } from '../utils/helpers.js';

export default function Tracker() {
  const { applications, moveApplication, deleteApplication } = useApp();
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sort, setSort] = useState('newest');
  const [toDelete, setToDelete] = useState(null);
  const [tab, setTab] = useState('saved'); // which column is shown on mobile

  const sensors = useSensors(useSensor(PointerSensor), useSensor(KeyboardSensor));
  const onDragEnd = ({ active, over }) => {
    const card = applications.find((a) => a.id === active.id);
    if (over && card && card.status !== over.id) moveApplication(card.id, over.id);
  };

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = applications.filter((a) =>
      (statusFilter === 'all' || a.status === statusFilter) && (!q || `${a.title} ${a.company}`.toLowerCase().includes(q)));
    const sorters = {
      newest: (a, b) => b.updatedAt - a.updatedAt,
      oldest: (a, b) => a.updatedAt - b.updatedAt,
      company: (a, b) => a.company.localeCompare(b.company),
      title: (a, b) => a.title.localeCompare(b.title),
    };
    return list.sort(sorters[sort]);
  }, [applications, query, statusFilter, sort]);

  const select = 'bg-white border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-emerald-500';

  return (
    <>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">Application Board</h1>
          <p className="text-sm text-slate-500 mt-1">Track and organize your job applications across different stages.</p>
        </div>
        <div className="flex gap-3">
          <Button type="button" variant="secondary" onClick={() => downloadCsv(applications)} className="text-xs">Export CSV</Button>
          <Button to="/tracker/new" className="text-xs">+ Add New Application</Button>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-3">
        <input type="search" aria-label="Search applications" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search title or company..." className={`${select} flex-1`} />
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className={select} aria-label="Filter by status">
          <option value="all">All stages</option>
          {STATUSES.map((s) => <option key={s.key} value={s.key}>{s.label}</option>)}
        </select>
        <select value={sort} onChange={(e) => setSort(e.target.value)} className={select} aria-label="Sort">
          <option value="newest">Newest</option>
          <option value="oldest">Oldest</option>
          <option value="company">Company A–Z</option>
          <option value="title">Title A–Z</option>
        </select>
      </div>

      {/* Mobile: one column at a time, chosen with these tabs. Desktop: all columns. */}
      <div className="md:hidden flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Choose a stage">
        {STATUSES.map((s) => (
          <button key={s.key} onClick={() => setTab(s.key)} aria-pressed={tab === s.key}
            className={`shrink-0 px-3 py-2 rounded-xl text-xs font-semibold border ${tab === s.key ? 'bg-emerald-700 text-white border-emerald-700' : 'bg-white text-slate-700 border-slate-200'}`}>
            {s.label} ({visible.filter((a) => a.status === s.key).length})
          </button>
        ))}
      </div>

<<<<<<< HEAD
=======
      <DndContext sensors={sensors} onDragEnd={onDragEnd}>
>>>>>>> 8e978b9 (Add devtrack phase 4 project)
      <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-4 gap-4 items-start">
        {STATUSES.map((s) => {
          const items = visible.filter((a) => a.status === s.key);
          return (
            <Column key={s.key} id={s.key} className={`${tab === s.key ? 'block' : 'hidden'} md:block bg-slate-100/70 p-4 rounded-2xl space-y-3 border border-slate-200/60`}>
              <div className="flex items-center justify-between px-1">
                <div className="flex items-center gap-2"><span className={`w-2.5 h-2.5 rounded-full ${s.dot}`} /><h2 className="font-bold text-slate-800 text-sm">{s.label}</h2></div>
                <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${s.badge}`}>{items.length}</span>
              </div>
              {items.length === 0 && <p className="text-xs text-slate-600 px-1 py-2">Nothing here.</p>}
              {items.map((a) => (
                <DragCard key={a.id} id={a.id} label={a.title} className={`bg-white p-4 rounded-xl border shadow-sm space-y-3 ${a.status === 'offer' ? 'border-emerald-300' : 'border-slate-200'}`}>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-500 font-medium">{a.company}</span>
                    <CompanyLogo name={a.company} size="w-6 h-6 rounded-md text-xs" />
                  </div>
                  <h3 className="font-bold text-slate-900 text-sm">{a.title}</h3>
                  <p className="text-xs text-slate-600">{[a.type, a.salary].filter(Boolean).join(' · ')}</p>
                  {a.followUpDate && <p className="text-xs text-blue-700">Follow up: {a.followUpDate}</p>}
                  {a.notes && <p className="text-xs text-slate-600 bg-slate-50 border border-slate-100 rounded-lg p-2 line-clamp-2">{a.notes}</p>}
                  <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100 text-xs">
                    <select value={a.status} onChange={(e) => moveApplication(a.id, e.target.value)} aria-label={`Move ${a.title} to another stage`} className="border border-slate-200 rounded-lg px-1.5 py-1 text-xs bg-white min-w-0">
                      {STATUSES.map((st) => <option key={st.key} value={st.key}>{st.label}</option>)}
                    </select>
                    <div className="flex items-center gap-3 shrink-0">
                      <Link to={`/tracker/${a.id}/edit`} className="text-slate-600 hover:text-slate-900">Edit</Link>
                      <button onClick={() => setToDelete(a)} className="text-slate-500 hover:text-red-600">Delete</button>
                    </div>
                  </div>
                  <p className="text-xs text-slate-500">Updated {timeAgo(a.updatedAt)}</p>
                </DragCard>
              ))}
            </Column>
          );
        })}
      </div>

      </DndContext>

      <Modal open={!!toDelete} title="Delete application?" onClose={() => setToDelete(null)}>
        <p className="text-sm text-slate-600">{toDelete && `${toDelete.title} at ${toDelete.company}`} will be removed permanently.</p>
        <div className="flex justify-end gap-3">
          <Button variant="secondary" onClick={() => setToDelete(null)}>Cancel</Button>
          <Button variant="danger" onClick={() => { deleteApplication(toDelete.id); setToDelete(null); }}>Delete</Button>
        </div>
      </Modal>
    </>
  );
}
