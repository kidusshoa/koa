# Notes App (Koa + Redis)

Simple REST API for notes using Koa and Redis.

## Quick start

1. Install dependencies:

   npm install

2. Start Redis locally (macOS Homebrew):

   brew install redis
   brew services start redis

   or run via Docker:

   docker run --name redis -p 6379:6379 -d redis

3. Copy `.env.example` to `.env` and adjust if needed.

4. Start the app in dev mode:

   npm run dev

5. API endpoints:

   - GET /notes
   - POST /notes { title, body }
   - GET /notes/:id
   - PUT /notes/:id { title, body }
   - DELETE /notes/:id

