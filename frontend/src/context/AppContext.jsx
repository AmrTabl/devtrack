import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import * as api from '../services/api.js';
import useLocalStorage from '../hooks/useLocalStorage.js';
import { todayISO } from '../utils/helpers.js';

const demoUser = { id: 'demo', name: 'Farida Emad', email: 'farida@example.com', password: 'password123' };
const demoProfile = { title: 'Frontend Developer', github: '', bio: '', openToWork: true, skills: ['React', 'TypeScript', 'Tailwind CSS'] };
const emptyProfile = { title: '', github: '', bio: '', openToWork: true, skills: [] };

const AppContext = createContext(null);
export const useApp = () => useContext(AppContext);

// Part 1: accounts and the login session.
export function AppProvider({ children }) {
  const [users, setUsers] = useLocalStorage('dt_users', [demoUser]);
  const [user, setUser] = useLocalStorage('dt_user', null);

  const login = (email, password) => {
    const found = users.find((u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password);
    if (!found) return false;
    setUser({ id: found.id ?? found.email, name: found.name, email: found.email });
    return true;
  };
  const register = ({ name, email, password }) => {
    if (users.some((u) => u.email.toLowerCase() === email.trim().toLowerCase())) return false;
    const id = `u${Date.now()}`;
    setUsers([...users, { id, name: name.trim(), email: email.trim(), password }]);
    setUser({ id, name: name.trim(), email: email.trim() });
    return true;
  };
  const logout = () => setUser(null);
  // Changing name/email must also update the saved account, or the user could not log in again.
  const updateAccount = ({ name, email }) => {
    setUsers((list) => list.map((u) => ((u.id ?? u.email) === (user.id ?? user.email) ? { ...u, name, email } : u)));
    setUser({ ...user, name, email });
  };

  const uid = user ? user.id ?? user.email : 'guest';
  return (
    // key={uid}: every account gets its own data and it reloads when the account changes.
    <DataLayer key={uid} uid={uid} auth={{ user, login, register, logout, updateAccount }}>
      {children}
    </DataLayer>
  );
}

// Part 2: the data that belongs to one user (applications, saved jobs, profile).
function DataLayer({ uid, auth, children }) {
  const isDemo = uid === 'demo';
  const [applications, setApplications] = useState([]);
  const [appsLoading, setAppsLoading] = useState(uid !== 'guest');
  const [appsError, setAppsError] = useState(false);
  const [toast, setToast] = useState(null);

  // READ
  const loadApplications = useCallback(async () => {
    if (uid === 'guest') return;
    setAppsLoading(true);
    setAppsError(false);
    try {
      setApplications(await api.getApplications(uid));
    } catch {
      setAppsError(true);
    } finally {
      setAppsLoading(false);
    }
  }, [uid]);
  useEffect(() => { loadApplications(); }, [loadApplications]);

  // Hide the message after 3 seconds.
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(timer);
  }, [toast]);
  const [savedIds, setSavedIds] = useLocalStorage(`dt_saved_${uid}`, isDemo ? [3, 4] : []);
  const [profile, setProfile] = useLocalStorage(`dt_profile_${uid}`, isDemo ? demoProfile : emptyProfile);

  const toggleSaved = useCallback(
    (id) => setSavedIds((ids) => (ids.includes(id) ? ids.filter((i) => i !== id) : [...ids, id])),
    [setSavedIds]);

<<<<<<< HEAD
  // CREATE, UPDATE, DELETE: each one returns true if it worked.
  const addApplication = async (data) => {
    try {
      const saved = await api.createApplication({ ...data, id: `a${Date.now()}`, userId: uid, updatedAt: Date.now() });
      setApplications((apps) => [saved, ...apps]);
      setToast('Application added');
      return true;
    } catch {
      setToast('Could not add the application. Try again.');
=======
  // Optimistic UI: change the screen first, then call the API. Undo if it fails.
  const addApplication = async (data) => {
    const item = { ...data, id: `a${Date.now()}`, userId: uid, updatedAt: Date.now() };
    setApplications((apps) => [item, ...apps]);
    try {
      await api.createApplication(item);
      setToast('Application added');
      return true;
    } catch {
      setApplications((apps) => apps.filter((a) => a.id !== item.id));
      setToast('Could not add the application. Change undone.');
>>>>>>> 8e978b9 (Add devtrack phase 4 project)
      return false;
    }
  };
  const updateApplication = async (id, data) => {
<<<<<<< HEAD
    try {
      const saved = await api.patchApplication(id, { ...data, updatedAt: Date.now() });
      setApplications((apps) => apps.map((a) => (a.id === id ? saved : a)));
      setToast('Application updated');
      return true;
    } catch {
      setToast('Could not update the application. Try again.');
=======
    const old = applications.find((a) => a.id === id);
    const changes = { ...data, updatedAt: Date.now() };
    setApplications((apps) => apps.map((a) => (a.id === id ? { ...a, ...changes } : a)));
    try {
      await api.patchApplication(id, changes);
      setToast('Application updated');
      return true;
    } catch {
      setApplications((apps) => apps.map((a) => (a.id === id ? old : a)));
      setToast('Could not update the application. Change undone.');
>>>>>>> 8e978b9 (Add devtrack phase 4 project)
      return false;
    }
  };
  const deleteApplication = async (id) => {
<<<<<<< HEAD
    try {
      await api.removeApplication(id);
      setApplications((apps) => apps.filter((a) => a.id !== id));
      setToast('Application deleted');
      return true;
    } catch {
      setToast('Could not delete the application. Try again.');
=======
    const old = applications.find((a) => a.id === id);
    setApplications((apps) => apps.filter((a) => a.id !== id));
    try {
      await api.removeApplication(id);
      setToast('Application deleted');
      return true;
    } catch {
      setApplications((apps) => [old, ...apps]);
      setToast('Could not delete the application. Change undone.');
>>>>>>> 8e978b9 (Add devtrack phase 4 project)
      return false;
    }
  };
  // Moving to any stage after "Saved" also sets the applied date if it is empty.
  const moveApplication = (id, status) => {
    const old = applications.find((a) => a.id === id);
    const appliedDate = status !== 'saved' && !old.appliedDate ? todayISO() : old.appliedDate;
    return updateApplication(id, { status, appliedDate });
  };

  return (
    <AppContext.Provider
      value={{ ...auth, appsLoading, appsError, loadApplications, applications, addApplication, updateApplication, deleteApplication, moveApplication, savedIds, toggleSaved, profile, setProfile }}
    >
      {children}
      {toast && <div role="status" className="fixed bottom-4 right-4 z-50 bg-slate-900 text-white text-sm px-4 py-3 rounded-xl shadow-lg">{toast}</div>}
    </AppContext.Provider>
  );
}
