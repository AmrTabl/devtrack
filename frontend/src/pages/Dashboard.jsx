import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, PieChart, Pie, Legend } from 'recharts';
import StatCard from '../components/StatCard.jsx';
import CompanyLogo from '../components/CompanyLogo.jsx';
import Button from '../components/Button.jsx';
import { useApp } from '../context/AppContext.jsx';
import { STATUSES, JOB_TYPES, TYPE_COLORS, timeAgo } from '../utils/helpers.js';

export default function Dashboard() {
  const { user, applications, savedIds, profile } = useApp();
  const count = (key) => applications.filter((a) => a.status === key).length;
  const totalApplied = applications.length - count('saved');
  const offerRate = totalApplied ? Math.round((count('offer') / totalApplied) * 100) : 0;
  const recent = [...applications].filter((a) => a.status !== 'saved').sort((a, b) => b.updatedAt - a.updatedAt).slice(0, 3);
  const interview = applications.find((a) => a.status === 'interview');
  const checks = [user.name, profile.title, profile.github, profile.bio, profile.skills.length > 0];
  const completion = Math.round((checks.filter(Boolean).length / checks.length) * 100);
  const badge = (key) => STATUSES.find((s) => s.key === key);

  // Chart data is calculated from the live applications, so the charts update when data changes.
  const stageData = useMemo(() => STATUSES.map((s) => ({ name: s.label, value: applications.filter((a) => a.status === s.key).length, color: s.color })), [applications]);
  const typeData = useMemo(() => JOB_TYPES.map((t) => ({ name: t, value: applications.filter((a) => a.type === t).length, color: TYPE_COLORS[t] })).filter((d) => d.value > 0), [applications]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">Welcome back, {user.name.split(' ')[0]} 👋</h1>
          <p className="text-sm text-slate-500 mt-1">Here is an overview of your job search performance and application metrics.</p>
        </div>
        <Button to="/jobs">Explore New Jobs &rarr;</Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Applied" value={totalApplied} note="Across all stages" noteClass="text-emerald-700" icon="📄" iconClass="bg-emerald-50 text-emerald-700" />
        <StatCard label="Interviews" value={count('interview')} note={`${count('interview')} in progress`} noteClass="text-blue-600" icon="🗓" iconClass="bg-blue-50 text-blue-600" />
        <StatCard label="Offer Rate" value={`${offerRate}%`} note={`${count('offer')} offer(s) so far`} noteClass="text-emerald-700" icon="🎉" iconClass="bg-purple-50 text-purple-600" />
        <StatCard label="Bookmarked Jobs" value={savedIds.length} note="Saved from the job board" icon="♡" iconClass="bg-amber-50 text-amber-600" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4">
            <h2 className="font-bold text-slate-900 text-lg">Applications by Stage</h2>
            <div role="img" aria-label={`Bar chart of applications by stage: ${stageData.map((d) => `${d.name} ${d.value}`).join(', ')}`} className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={stageData} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
                  <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                  <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
                  <Tooltip cursor={{ fill: '#f1f5f9' }} />
                  <Bar dataKey="value" name="Applications" radius={[6, 6, 0, 0]}>
                    {stageData.map((d) => <Cell key={d.name} fill={d.color} />)}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-slate-900 text-lg">Recent Applications</h2>
              <Link to="/tracker" className="text-xs text-emerald-700 font-semibold hover:underline">View Tracker &rarr;</Link>
            </div>
            {recent.length === 0 ? <p className="text-sm text-slate-500">No applications yet. <Link to="/tracker/new" className="text-emerald-700 font-semibold hover:underline">Add your first one</Link>.</p> : (
              <div className="divide-y divide-slate-100">
                {recent.map((a) => (
                  <div key={a.id} className="py-4 first:pt-0 last:pb-0 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <CompanyLogo name={a.company} size="w-10 h-10 rounded-xl text-sm" />
                      <div>
                        <h3 className="font-bold text-slate-900 text-sm">{a.title}</h3>
                        <p className="text-xs text-slate-500">{a.company} · {timeAgo(a.updatedAt)}</p>
                      </div>
                    </div>
                    <span className={`text-xs px-3 py-1 rounded-full font-medium ${badge(a.status).badge}`}>{badge(a.status).label}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4">
            <h2 className="font-bold text-slate-900 text-base">Jobs by Type</h2>
            {typeData.length === 0 ? <p className="text-sm text-slate-500">Add applications to see this chart.</p> : (
              <div role="img" aria-label={`Pie chart of jobs by type: ${typeData.map((d) => `${d.name} ${d.value}`).join(', ')}`} className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={typeData} dataKey="value" nameKey="name" innerRadius={45} outerRadius={80} paddingAngle={2}>
                      {typeData.map((d) => <Cell key={d.name} fill={d.color} />)}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4">
            <h2 className="font-bold text-slate-900 text-base border-b border-slate-100 pb-3">Upcoming Interview</h2>
            {interview ? (
              <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 space-y-2">
                <span className="text-xs font-bold text-blue-700 uppercase">Interviewing</span>
                <p className="font-bold text-slate-900 text-sm">{interview.company} - {interview.title}</p>
                {interview.notes && <p className="text-xs text-slate-500">{interview.notes}</p>}
              </div>
            ) : <p className="text-sm text-slate-500">No interviews scheduled.</p>}
          </div>
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="font-bold text-slate-900">Profile Completion</span>
              <span className="font-bold text-emerald-700">{completion}%</span>
            </div>
            <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
              <div className="bg-emerald-500 h-full rounded-full transition-all" style={{ width: `${completion}%` }} />
            </div>
            {completion < 100 && <Link to="/profile" className="text-xs text-emerald-700 hover:underline">Complete your profile &rarr;</Link>}
          </div>
        </div>
      </div>
    </div>
  );
}
