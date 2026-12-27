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
