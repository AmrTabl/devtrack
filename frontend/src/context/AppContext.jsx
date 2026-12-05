import { createContext, useContext } from 'react';
import useLocalStorage from '../hooks/useLocalStorage.js';
import { todayISO } from '../utils/helpers.js';

const day = 864e5;
const now = Date.now();
const daysAgo = (n) => new Date(now - n * day).toISOString().slice(0, 10);
const base = { url: '', appliedDate: '', contactEmail: '', followUpDate: '', notes: '' };

// Demo data is only given to the demo account. New accounts start empty.
const seedApps = [
  { ...base, id: 'a1', title: 'UI Engineer', company: 'GitHub', type: 'Full-time', salary: '$130k - $160k', status: 'saved', updatedAt: now - 1 * day },
  { ...base, id: 'a2', title: 'Frontend Architect', company: 'Notion', type: 'Remote', salary: '$140k - $170k', status: 'saved', updatedAt: now - 3 * day },
  { ...base, id: 'a3', title: 'Senior Frontend Engineer', company: 'Linear', type: 'Full-time', salary: '$120k - $150k', status: 'applied', appliedDate: daysAgo(2), url: 'https://linear.app/careers', updatedAt: now - 2 * day },
  { ...base, id: 'a4', title: 'React Specialist', company: 'Vercel', type: 'Remote', salary: '$115k - $145k', status: 'interview', appliedDate: daysAgo(5), notes: 'Tech Round: Tomorrow at 4 PM', contactEmail: 'recruiter@vercel.example', followUpDate: daysAgo(-3), updatedAt: now - 5 * day },
  { ...base, id: 'a5', title: 'Fullstack Developer', company: 'Stripe', type: 'Full-time', salary: '$145,000', status: 'offer', appliedDate: daysAgo(12), notes: 'Deadline: Nov 2', updatedAt: now - 7 * day },
  { ...base, id: 'a6', title: 'Web Developer', company: 'Figma', type: 'Contract', salary: '$90k - $110k', status: 'closed', appliedDate: daysAgo(20), notes: 'Position was filled', updatedAt: now - 10 * day },
  { ...base, id: 'a7', title: 'Frontend Intern', company: 'Canva', type: 'Internship', salary: '', status: 'saved', updatedAt: now - 4 * day },
];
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
  const [applications, setApplications] = useLocalStorage(`dt_apps_${uid}`, isDemo ? seedApps : []);
  const [savedIds, setSavedIds] = useLocalStorage(`dt_saved_${uid}`, isDemo ? [3, 4] : []);
  const [profile, setProfile] = useLocalStorage(`dt_profile_${uid}`, isDemo ? demoProfile : emptyProfile);

  const toggleSaved = (id) => setSavedIds((ids) => (ids.includes(id) ? ids.filter((i) => i !== id) : [...ids, id]));

  const addApplication = (data) => setApplications((apps) => [{ ...data, id: `a${Date.now()}`, updatedAt: Date.now() }, ...apps]);
  const updateApplication = (id, data) =>
    setApplications((apps) => apps.map((a) => (a.id === id ? { ...a, ...data, updatedAt: Date.now() } : a)));
  const deleteApplication = (id) => setApplications((apps) => apps.filter((a) => a.id !== id));
  // Moving to any stage after "Saved" also sets the applied date if it is empty.
  const moveApplication = (id, status) =>
    setApplications((apps) =>
      apps.map((a) => (a.id === id ? { ...a, status, appliedDate: status !== 'saved' && !a.appliedDate ? todayISO() : a.appliedDate, updatedAt: Date.now() } : a)));

  return (
    <AppContext.Provider
      value={{ ...auth, applications, addApplication, updateApplication, deleteApplication, moveApplication, savedIds, toggleSaved, profile, setProfile }}
    >
      {children}
    </AppContext.Provider>
  );
}
