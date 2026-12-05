# DevTrack — Developer Job & Application Tracker

**Course:** SW 302 User Interface Development, Fall 2026 (Phase 3: Core React Components)
**Team members:** _add names here_

DevTrack helps software engineering students search tech jobs, bookmark them, and track each application
through the stages Saved → Applied → Interviewing → Offer → Closed.

## Repository structure
| Folder | Content |
|---|---|
| `frontend/` | React + Vite + Tailwind CSS app (source code) |
| `backend/` | Mock data (`jobs.json`) used by the frontend |
| `docs/` | Submitted documents (proposal, wireframes, reports) |
| `tests/` | Test cases / manual test reports |
| `deployment/` | Deployment notes |

## How to run
```bash
cd frontend
npm install
npm run dev        # http://localhost:5173
npm run build      # production build
```
The frontend reads the mock jobs directly from `backend/jobs.json`, so there is no separate server to start in Phase 3.

**Demo login:** `farida@example.com` / `password123` (or create an account on the Register page).
Each account has its own applications, saved jobs and profile. New accounts start empty.

## Links to documents
See the `docs/` folder. Full feature list and component structure: [frontend/README.md](frontend/README.md).
