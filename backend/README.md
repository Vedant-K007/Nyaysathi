# Local backend

The React app uses the Node API on port `8001`.

From the project root, install the backend packages once and start its API:

```powershell
cd backend
npm ci
npm start
```

Without a Gemini key, the API uses bundled sample data and returns clearly labeled non-AI responses. When `GEMINI_API_KEY` is present, AI endpoints use Gemini automatically unless `LOCAL_DEMO_MODE=true`.

To enable live AI, set `GEMINI_API_KEY` in `backend/.env` and restart the API. To enable MySQL-backed data, also set `DB_HOST`, `DB_USER`, `DB_PASSWORD`, and `DB_NAME`. Without a database password, the API uses bundled case data while Gemini can still run. Use credentials for services you control; do not commit `.env`.

For local sign-in and Firestore data, start the Firebase emulators from the project root with `npm run emulators`. Development builds connect to those emulators automatically.

`main.py` is a separate legacy FastAPI service on port `8000`; it is not used by the React app.

## Deploying the Node API to Render

The repository's `render.yaml` defines the Node API service with `backend` as its root directory and `/health` as its health check. In Render, create a new Blueprint instance from this repository and deploy the `nyaysathi-api` service. Render provides the public API URL after deployment.

Set `VITE_API_URL` in the Vercel frontend project's environment variables to that API URL, then redeploy the frontend. To enable live Gemini responses, add `GEMINI_API_KEY` to the Render service's environment variables; without it, the API uses its demo responses.
