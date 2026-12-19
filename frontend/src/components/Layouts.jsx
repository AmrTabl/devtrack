import { Link, Navigate, Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar.jsx';
import FetchStatus from './FetchStatus.jsx';
import Footer from './Footer.jsx';
import { useApp } from '../context/AppContext.jsx';

export function MainLayout() {
  return (
    <div className="font-sans bg-slate-50 text-slate-800 min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6"><Outlet /></main>
      <Footer />
    </div>
  );
}

export function AuthLayout() {
  return (
    <div className="font-sans bg-slate-50 text-slate-800 min-h-screen flex flex-col justify-between">
      <header className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-emerald-700 rounded-lg flex items-center justify-center text-white font-bold text-lg">D</div>
          <span className="font-bold text-xl text-slate-900">DevTrack</span>
        </Link>
        <Link to="/" className="text-xs text-slate-500 hover:text-emerald-700 font-medium">&larr; Back to Home</Link>
      </header>
      <main className="w-full max-w-md mx-auto px-4 py-8"><Outlet /></main>
      <p className="py-6 text-center text-xs text-slate-500">&copy; 2026 DevTrack. All rights reserved.</p>
    </div>
  );
}

export function ProtectedRoute() {
  const { user, appsLoading, appsError, loadApplications } = useApp();
  const location = useLocation();
  if (user && (appsLoading || appsError)) return <FetchStatus loading={appsLoading} onRetry={loadApplications} />;
  return user ? <Outlet /> : <Navigate to="/login" state={{ from: location.pathname }} replace />;
}
