import { lazy, Suspense } from 'react';
import FetchStatus from './components/FetchStatus.jsx';
import { Routes, Route } from 'react-router-dom';
import { MainLayout, AuthLayout, ProtectedRoute } from './components/Layouts.jsx';

// Each page is downloaded only when it is opened.
const Home = lazy(() => import('./pages/Home.jsx'));
const Login = lazy(() => import('./pages/Login.jsx'));
const Register = lazy(() => import('./pages/Register.jsx'));
const ForgotPassword = lazy(() => import('./pages/ForgotPassword.jsx'));
const Jobs = lazy(() => import('./pages/Jobs.jsx'));
const JobDetails = lazy(() => import('./pages/JobDetails.jsx'));
const Dashboard = lazy(() => import('./pages/Dashboard.jsx'));
const Tracker = lazy(() => import('./pages/Tracker.jsx'));
const ApplicationForm = lazy(() => import('./pages/ApplicationForm.jsx'));
const SavedJobs = lazy(() => import('./pages/SavedJobs.jsx'));
const Profile = lazy(() => import('./pages/Profile.jsx'));
const NotFound = lazy(() => import('./pages/NotFound.jsx'));

export default function App() {
  return (
    <Suspense fallback={<FetchStatus loading />}>
    <Routes>
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
      </Route>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/jobs/:id" element={<JobDetails />} />
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/tracker" element={<Tracker />} />
          <Route path="/tracker/new" element={<ApplicationForm />} />
          <Route path="/tracker/:id/edit" element={<ApplicationForm />} />
          <Route path="/saved" element={<SavedJobs />} />
          <Route path="/profile" element={<Profile />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
    </Suspense>
  );
}
