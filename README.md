# DevTrack — Developer Job & Application Tracker

**Course:** SW 302 User Interface Development, Fall 2026 (Phase 4: Advanced Features & Data Integration)
**Team members:** _add names here_

DevTrack helps software engineering students search tech jobs, bookmark them, and track each application
through the stages Saved → Applied → Interviewing → Offer → Closed.

## Repository structure
| Folder | Content |
|---|---|
| `frontend/` | React + Vite + Tailwind CSS app (source code) |
| `backend/` | Mock data (`db.json`) served by JSON Server |
| `docs/` | Submitted documents (proposal, wireframes, reports) |
| `tests/` | Test cases / manual test reports |
| `deployment/` | Deployment notes |

## How to run
```bash
cd frontend
npm install
npm run api        # terminal 1: JSON Server on port 3001
npm run dev        # terminal 2: http://localhost:5173
npm run build      # production build
```
Jobs and applications come from JSON Server (`backend/db.json`). Login, saved jobs and profile are stored in localStorage (mock authentication).

## API
`GET /jobs`, `GET /jobs/:id`, and `GET / POST / PATCH / DELETE /applications` (requests are in `frontend/src/services/api.js`).

## Global state
`AppContext` holds the user session, applications (with loading and error state), saved jobs, profile and toast messages.

**Demo login:** `farida@example.com` / `password123` (or create an account on the Register page).
Each account has its own applications, saved jobs and profile. New accounts start empty.

## Links to documents
See the `docs/` folder. Full feature list and component structure: [frontend/README.md](frontend/README.md).
