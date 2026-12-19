import { useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import InputField from '../components/InputField.jsx';
import Button from '../components/Button.jsx';
import NotFound from './NotFound.jsx';
import { useApp } from '../context/AppContext.jsx';
import { STATUSES, JOB_TYPES, isUrl, isEmail, hasErrors } from '../utils/helpers.js';

const empty = { title: '', company: '', type: 'Full-time', url: '', salary: '', appliedDate: '', contactEmail: '', followUpDate: '', status: 'saved', notes: '' };

export default function ApplicationForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const prefill = useLocation().state?.prefill; // sent from the Job Details page
  const { applications, addApplication, updateApplication } = useApp();
  const existing = id ? applications.find((a) => a.id === id) : null;
  const [form, setForm] = useState(existing ? { ...empty, ...existing } : { ...empty, ...prefill });
  const [errors, setErrors] = useState({});
  if (id && !existing) return <NotFound />;

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const onSubmit = async (e) => {
    e.preventDefault();
    const errs = {};
    if (!form.title.trim()) errs.title = 'Job title is required.';
    if (!form.company.trim()) errs.company = 'Company name is required.';
    if (form.url && !isUrl(form.url)) errs.url = 'Enter a valid URL starting with http:// or https://';
    if (form.status !== 'saved' && !form.appliedDate) errs.appliedDate = 'Applied date is required for this status.';
    if (form.contactEmail && !isEmail(form.contactEmail)) errs.contactEmail = 'Enter a valid email address.';
    if (form.followUpDate && form.appliedDate && form.followUpDate < form.appliedDate) errs.followUpDate = 'Follow-up date cannot be before the applied date.';
    setErrors(errs);
    if (hasErrors(errs)) return;
    const { id: _id, updatedAt: _u, ...data } = form;
    const ok = existing ? await updateApplication(existing.id, data) : await addApplication(data);
    if (ok) navigate('/tracker');
  };
  const idx = STATUSES.findIndex((s) => s.key === form.status);

  return (
    <>
      <Link to="/tracker" className="text-xs text-slate-500 hover:text-slate-800 inline-block">&larr; Back to applications</Link>
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <h1 className="text-2xl font-bold text-slate-900">{existing ? 'Edit Application' : 'Add Application'}</h1>
        <Button type="submit" form="app-form" className="bg-emerald-700 hover:bg-emerald-800">{existing ? 'Save Changes' : 'Add Application'}</Button>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-4 sm:p-6 rounded-2xl border border-slate-200 shadow-sm">
          <form id="app-form" onSubmit={onSubmit} noValidate className="space-y-4">
            <InputField label="Job Title" id="title" name="title" value={form.title} onChange={onChange} error={errors.title} />
            <InputField label="Company Name" id="company" name="company" value={form.company} onChange={onChange} error={errors.company} />
            <InputField label="Job Type" id="type" name="type" as="select" value={form.type} onChange={onChange}>
              {JOB_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
            </InputField>
            <InputField label="Job URL" id="url" name="url" type="url" placeholder="https://..." value={form.url} onChange={onChange} error={errors.url} />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <InputField label="Salary" id="salary" name="salary" placeholder="$120,000 - $150,000" value={form.salary} onChange={onChange} />
              <InputField label="Applied Date" id="appliedDate" name="appliedDate" type="date" value={form.appliedDate} onChange={onChange} error={errors.appliedDate} />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <InputField label="Contact Email" id="contactEmail" name="contactEmail" type="email" placeholder="recruiter@company.com" value={form.contactEmail} onChange={onChange} error={errors.contactEmail} />
              <InputField label="Follow-up Date" id="followUpDate" name="followUpDate" type="date" value={form.followUpDate} onChange={onChange} error={errors.followUpDate} />
            </div>
            <fieldset>
              <legend className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">Status</legend>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-xs">
                {STATUSES.map((s) => (
                  <label key={s.key} className={`flex items-center gap-2 p-2.5 border rounded-lg cursor-pointer ${form.status === s.key ? 'border-emerald-500 bg-emerald-50' : 'border-slate-200'}`}>
                    <input type="radio" name="status" value={s.key} checked={form.status === s.key} onChange={onChange} className="accent-emerald-600" />
                    <span>{s.label}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <InputField label="Notes (e.g. interview details)" id="notes" name="notes" as="textarea" rows={4} value={form.notes} onChange={onChange} />
          </form>
        </div>
        <div className="bg-white p-4 sm:p-6 rounded-2xl border border-slate-200 shadow-sm h-fit">
          <h3 className="text-sm font-bold text-slate-800 mb-1">Application status</h3>
          <span className={`inline-block text-xs font-semibold px-2.5 py-1 rounded-full mb-6 ${STATUSES[idx].badge}`}>{STATUSES[idx].label}</span>
          <ol className="space-y-4 text-xs">
            {STATUSES.map((s, i) => (
              <li key={s.key} className={`flex items-center gap-2 ${i <= idx ? 'text-slate-800' : 'text-slate-500'} ${i === idx ? 'font-semibold' : ''}`}>
                <span className={`w-2 h-2 rounded-full ${i < idx ? 'bg-emerald-700' : i === idx ? 'border-2 border-emerald-600 bg-white' : 'border border-slate-300 bg-white'}`} />
                {s.label}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </>
  );
}
