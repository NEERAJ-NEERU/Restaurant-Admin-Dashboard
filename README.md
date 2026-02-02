# Restaurant Admin Dashboard

Quick scaffold for the Eatoes Intern Technical Assessment.

## Backend
cd server
npm install
cp .env.example .env and update MONGODB_URI
npm run seed # to populate sample data
npm run dev

API runs on http://localhost:5000

## Frontend
cd frontend
npm install
npm run dev

Vite dev server proxies `/api` to `http://localhost:5000` in development.

---

Files added:
- server/: Express + Mongoose API, models, routes, controllers, seed script
- frontend/: hooks, pages, components, axios, router setup
