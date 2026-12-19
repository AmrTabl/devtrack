import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext.jsx';
import { useApp } from '../context/AppContext.jsx';

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/jobs', label: 'Find Jobs' },
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/tracker', label: 'My Tracker' },
];

export default function Navbar() {
  const { user, logout, savedIds } = useApp();
  const { theme, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const initials = user ? user.name.split(' ').map((p) => p[0]).slice(0, 2).join('').toUpperCase() : '';
  const desktop = ({ isActive }) =>
    `transition-colors py-1 ${isActive ? 'text-emerald-700 border-b-2 border-emerald-600' : 'text-slate-600 hover:text-emerald-700'}`;
  const handleLogout = () => { logout(); setOpen(false); navigate('/'); };

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-emerald-700 rounded-lg flex items-center justify-center text-white font-bold text-lg">D</div>
            <span className="font-bold text-xl text-slate-900">DevTrack</span>
          </Link>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            {links.map((l) => <NavLink key={l.to} to={l.to} end={l.end} className={desktop}>{l.label}</NavLink>)}
          </nav>
        </div>
        <div className="flex items-center gap-3">
          <button type="button" onClick={toggleTheme} aria-label="Toggle dark mode">{theme === 'dark' ? '☀️' : '🌙'}</button>
          {user ? (
            <>
              <Link to="/saved" className="relative text-slate-500 hover:text-slate-700 p-2 rounded-full hover:bg-slate-100 text-lg" aria-label="Saved jobs">
                ♡{savedIds.length > 0 && <span className="absolute top-1 right-0 w-2 h-2 bg-emerald-500 rounded-full" />}
              </Link>
              <button onClick={handleLogout} className="hidden sm:block text-xs font-semibold text-slate-600 hover:text-emerald-700">Sign Out</button>
              <Link to="/profile" aria-label="Profile" className="w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center font-semibold text-xs">{initials}</Link>
            </>
          ) : (
            <>
              <Link to="/login" className="text-xs font-semibold text-slate-700 hover:text-emerald-700">Sign In</Link>
              <Link to="/register" className="bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-xs px-4 py-2 rounded-xl shadow-sm">Get Started</Link>
            </>
          )}
          <button onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open} className="md:hidden rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700">☰</button>
        </div>
      </div>
      {open && (
        <nav className="md:hidden border-t border-slate-100 bg-white px-4 py-3 flex flex-col gap-3 text-sm">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} onClick={() => setOpen(false)} className={({ isActive }) => (isActive ? 'text-emerald-700 font-semibold' : 'text-slate-600')}>{l.label}</NavLink>
          ))}
          {user && <button onClick={handleLogout} className="text-left text-slate-600">Sign Out</button>}
        </nav>
      )}
    </header>
  );
}
