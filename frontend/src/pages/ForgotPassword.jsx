import { useState } from 'react';
import { Link } from 'react-router-dom';
import InputField from '../components/InputField.jsx';
import Button from '../components/Button.jsx';
import { isEmail } from '../utils/helpers.js';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const onSubmit = (e) => {
    e.preventDefault();
    if (!isEmail(email)) return setError('Enter a valid email address.');
    setError('');
    setSent(true);
  };

  return (
    <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-2xl font-bold text-slate-900">Reset Password</h1>
        <p className="text-sm text-slate-500">Enter your email and we will send you a link to reset your password.</p>
      </div>
      {sent ? (
        <p className="text-sm text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-3">A reset link has been sent to {email}.</p>
      ) : (
        <form onSubmit={onSubmit} noValidate className="space-y-4">
          <InputField label="Email Address" id="email" type="email" placeholder="farida@example.com" value={email} onChange={(e) => setEmail(e.target.value)} error={error} />
          <Button type="submit" className="w-full py-3">Send Reset Link</Button>
        </form>
      )}
      <p className="text-xs text-center text-slate-500">Remembered it? <Link to="/login" className="text-emerald-700 font-semibold hover:underline">Back to sign in</Link></p>
    </div>
  );
}
