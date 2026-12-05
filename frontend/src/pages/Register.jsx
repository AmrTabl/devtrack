import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import InputField from '../components/InputField.jsx';
import Button from '../components/Button.jsx';
import { useApp } from '../context/AppContext.jsx';
import { isEmail, hasErrors } from '../utils/helpers.js';

export default function Register() {
  const { register } = useApp();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [errors, setErrors] = useState({});

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const onSubmit = (e) => {
    e.preventDefault();
    const errs = {};
    if (form.name.trim().length < 2) errs.name = 'Name must be at least 2 characters.';
    if (!isEmail(form.email)) errs.email = 'Enter a valid email address.';
    if (form.password.length < 6) errs.password = 'Password must be at least 6 characters.';
    if (form.confirm !== form.password) errs.confirm = 'Passwords do not match.';
    if (!hasErrors(errs) && !register(form)) errs.email = 'An account with this email already exists.';
    setErrors(errs);
    if (!hasErrors(errs)) navigate('/dashboard');
  };

  return (
    <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-2xl font-bold text-slate-900">Create Your Account</h1>
        <p className="text-sm text-slate-500">Start tracking your developer job search today</p>
      </div>
      <form onSubmit={onSubmit} noValidate className="space-y-4">
        <InputField label="Full Name" id="name" name="name" placeholder="Farida Ahmed" value={form.name} onChange={onChange} error={errors.name} />
        <InputField label="Email Address" id="email" name="email" type="email" placeholder="farida@example.com" value={form.email} onChange={onChange} error={errors.email} />
        <InputField label="Password" id="password" name="password" type="password" placeholder="••••••••" value={form.password} onChange={onChange} error={errors.password} />
        <InputField label="Confirm Password" id="confirm" name="confirm" type="password" placeholder="••••••••" value={form.confirm} onChange={onChange} error={errors.confirm} />
        <Button type="submit" className="w-full py-3">Create Account</Button>
      </form>
      <p className="text-xs text-center text-slate-500">Already have an account? <Link to="/login" className="text-emerald-700 font-semibold hover:underline">Sign in</Link></p>
    </div>
  );
}
