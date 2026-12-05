# DevTrack frontend (Phase 3)

React, Vite, Tailwind CSS (installed locally, no CDN), React Router and Recharts.

## Local setup
```bash
npm install
npm run dev      # start dev server
npm run build    # production build
```
**Demo login:** `farida@example.com` / `password123`

## Implemented features
- **Routing:** `react-router-dom` with `/jobs/:id`, `/tracker/:id/edit`, protected routes (redirect to login and back), `NavLink` highlighting and a 404 route.
- **Forms (controlled inputs + validation, field-level errors):** Login, Register, Forgot Password, Add/Edit Application, Profile.
- **Jobs page:** live search (title, company, skill, location), filters (job type incl. Remote, experience level, salary), sorting, pagination (6 per page), bookmark jobs.
- **Job details:** "Add to Tracker" opens the Add Application form with the job's details already filled in.
- **Tracker (board):** search, stage filter, sort, add, edit, move between any stage with a dropdown, delete with a confirmation modal, export to CSV. On mobile the columns become tabs.
- **Application form:** title, company, type, URL, salary, applied date, contact email, follow-up date, status, notes. Email, URL and date rules are validated.
- **Dashboard:** counters (total applied, interviews, offer rate, bookmarks), a bar chart of applications by stage and a pie chart of jobs by type. All values are calculated from live data, so the charts update when you add, move or delete applications.
- **Persistence (`localStorage`):** login session, accounts, and per-user applications, saved jobs and profile.
- **Accessibility:** labelled inputs and errors (`aria-describedby`, `role="alert"`), accessible modal (focus moves in and returns, Esc closes), `aria-expanded` on the menu button, chart text summaries, higher-contrast colours.

## Structure
```
src/
├── components/   Navbar, Footer, Layouts (Main/Auth/ProtectedRoute), Button, InputField, Modal, JobCard, StatCard, CompanyLogo
├── pages/        Home, Login, Register, ForgotPassword, Jobs, JobDetails, Dashboard, Tracker, ApplicationForm, SavedJobs, Profile, NotFound
├── context/      AppContext.jsx (accounts + login, then per-user applications, saved jobs, profile)
├── hooks/        useLocalStorage.js
├── utils/        helpers.js (stages, job types, validators, CSV export)
├── App.jsx       Routes
└── main.jsx
```
Mock data lives in `../backend/jobs.json` and is imported with the `@backend` alias (see `vite.config.js`).

## Notes
- Authentication is simulated on the client only (not secure; for coursework).
- Social sign-in buttons and file upload from the Phase 2 prototype are not included because they have no working behaviour yet.
