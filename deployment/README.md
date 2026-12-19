# Deployment
Live URL: [add after deploying]

1. API on Render: New > Web Service > this repository.
   Root directory `frontend`, build command `npm install`,
   start command `npx json-server ../backend/db.json --host 0.0.0.0 --port $PORT`
2. Website on Vercel: import the repository, root directory `frontend`,
   environment variable `VITE_API_URL` = the Render URL (no slash at the end). Deploy.
