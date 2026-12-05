import { useState } from 'react';
import InputField from '../components/InputField.jsx';
import Button from '../components/Button.jsx';
import { useApp } from '../context/AppContext.jsx';
import { isEmail, isUrl, hasErrors } from '../utils/helpers.js';

export default function Profile() {
  const { user, updateAccount, profile, setProfile } = useApp();
  const [form, setForm] = useState({ name: user.name, email: user.email, ...profile });
  const [skill, setSkill] = useState('');
  const [errors, setErrors] = useState({});
  const [saved, setSaved] = useState(false);

  const onChange = (e) => { setSaved(false); setForm({ ...form, [e.target.name]: e.target.value }); };
  const addSkill = () => {
    const s = skill.trim();
    if (s && !form.skills.some((x) => x.toLowerCase() === s.toLowerCase())) setForm({ ...form, skills: [...form.skills, s] });
    setSkill('');
  };
  const onSubmit = (e) => {
    e.preventDefault();
    const errs = {};
    if (form.name.trim().length < 2) errs.name = 'Name must be at least 2 characters.';
    if (!isEmail(form.email)) errs.email = 'Enter a valid email address.';
    if (form.github && !isUrl(form.github)) errs.github = 'Enter a valid URL.';
    setErrors(errs);
    if (hasErrors(errs)) return;
    const { name, email, ...rest } = form;
    updateAccount({ name: name.trim(), email: email.trim() });
    setProfile(rest);
    setSaved(true);
  };
  const initials = form.name.split(' ').map((p) => p[0]).slice(0, 2).join('').toUpperCase();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">Profile &amp; Settings</h1>
        <p className="text-sm text-slate-500 mt-1">Manage your developer profile and job preferences.</p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm text-center space-y-4 h-fit">
          <div className="w-24 h-24 mx-auto rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-3xl">{initials}</div>
          <div>
            <h2 className="font-bold text-slate-900 text-lg">{form.name}</h2>
            <p className="text-xs text-slate-500">{form.title}</p>
          </div>
          <label className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full cursor-pointer">
            <input type="checkbox" className="accent-emerald-600" checked={form.openToWork} onChange={(e) => { setSaved(false); setForm({ ...form, openToWork: e.target.checked }); }} />
            Open to Work
          </label>
        </div>
        <form onSubmit={onSubmit} noValidate className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-6">
          <h2 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-4">Personal Details</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <InputField label="Full Name" id="name" name="name" value={form.name} onChange={onChange} error={errors.name} />
            <InputField label="Email Address" id="email" name="email" type="email" value={form.email} onChange={onChange} error={errors.email} />
          </div>
          <InputField label="Target Title" id="title" name="title" value={form.title} onChange={onChange} />
          <InputField label="GitHub Profile" id="github" name="github" type="url" placeholder="https://github.com/yourusername" value={form.github} onChange={onChange} error={errors.github} />
          <InputField label="Bio / Summary" id="bio" name="bio" as="textarea" rows={3} value={form.bio} onChange={onChange} />
          <div className="space-y-3">
            <h2 className="text-lg font-bold text-slate-900">Skills &amp; Technologies</h2>
            <div className="flex flex-wrap gap-2">
              {form.skills.map((s) => (
                <span key={s} className="bg-slate-100 text-slate-700 text-xs font-medium px-3 py-1.5 rounded-lg flex items-center gap-2">
                  {s}
                  <button type="button" aria-label={`Remove ${s}`} onClick={() => { setSaved(false); setForm({ ...form, skills: form.skills.filter((x) => x !== s) }); }} className="text-slate-500 hover:text-red-500">&times;</button>
                </span>
              ))}
            </div>
            <div className="flex gap-2">
              <input value={skill} onChange={(e) => setSkill(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addSkill(); } }} placeholder="Add a skill" className="flex-1 px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500" />
              <Button type="button" variant="secondary" onClick={addSkill}>+ Add</Button>
            </div>
          </div>
          <div className="flex items-center justify-end gap-4 pt-4">
            {saved && <span className="text-sm text-emerald-700 font-medium">Saved ✓</span>}
            <Button type="submit">Save Changes</Button>
          </div>
        </form>
      </div>
    </div>
  );
}
