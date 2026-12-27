# Task 4 — Secure Application Integration

A beginner-friendly internship portal demo with a frontend, Express API, SQLite persistence, server-side validation, security middleware, and integration tests.

## Requirements
- Node.js 18+
- npm

## Setup
1. Extract this folder.
2. Open a terminal in `backend`.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Copy `.env.example` to `.env` and adjust values if needed.
5. Start the API:
   ```bash
   npm run dev
   ```
6. Open `frontend/index.html` in a browser, or serve the frontend using a local static server. The API defaults to `http://localhost:5000`.

## Run tests
From `backend`:
```bash
npm test
```

## API endpoints
- `GET /api/internships` — list internships
- `POST /api/applications` — submit an application
- `GET /api/health` — health check

## Security features
- Helmet security headers
- Express rate limiting
- CORS allow-list from environment configuration
- Server-side input validation
- SQLite prepared statements / parameterized queries
- Generic error responses; detailed errors stay in server logs
- Environment-based configuration

## Demo notes
This is a learning/demo project. Before production use, add authentication and authorization, stronger resume-file handling, database migrations/backups, monitoring, and privacy/legal review. Resume URL is accepted as a URL field; this project does not upload or scan resume files.
