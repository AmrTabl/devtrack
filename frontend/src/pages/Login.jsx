import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import InputField from '../components/InputField.jsx';
import Button from '../components/Button.jsx';
import { useApp } from '../context/AppContext.jsx';
import { isEmail, hasErrors } from '../utils/helpers.js';

export default function Login() {
  const { login } = useApp();
  const navigate = useNavigate();
  const from = useLocation().state?.from || '/dashboard';
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const onSubmit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!isEmail(form.email)) errs.email = 'Enter a valid email address.';
    if (form.password.length < 6) errs.password = 'Password must be at least 6 characters.';
    if (!hasErrors(errs) && !login(form.email, form.password)) errs.form = 'Incorrect email or password.';
    setErrors(errs);
    if (!hasErrors(errs)) navigate(from, { replace: true });
  };

  return (
    <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-2xl font-bold text-slate-900">Welcome Back</h1>
        <p className="text-sm text-slate-500">Sign in to your account to continue tracking your applications</p>
      </div>
      <form onSubmit={onSubmit} noValidate className="space-y-4">
        {errors.form && <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-xl px-4 py-2">{errors.form}</p>}
        <InputField label="Email Address" id="email" name="email" type="email" placeholder="farida@example.com" value={form.email} onChange={onChange} error={errors.email} />
        <InputField label="Password" id="password" name="password" type="password" placeholder="••••••••" value={form.password} onChange={onChange} error={errors.password}
          rightLabel={<Link to="/forgot-password" className="text-xs text-emerald-700 hover:underline font-medium">Forgot?</Link>} />
        <Button type="submit" className="w-full py-3">Sign In</Button>
      </form>
      <p className="text-xs text-center text-slate-500">Demo account: farida@example.com / password123</p>
      <p className="text-xs text-center text-slate-500">Don't have an account? <Link to="/register" className="text-emerald-700 font-semibold hover:underline">Create one</Link></p>
    </div>
  );
}
