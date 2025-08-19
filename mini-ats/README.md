# Mini ATS (Job Application Tracker + Analytics Dashboard)

**Stack:** React + Vite + Tailwind, Node + Express, MongoDB Atlas/local, Recharts, react-beautiful-dnd

## Quick Start
### Backend
```bash
cd backend
npm install
cp .env.example .env   # edit MONGO_URI if needed
npm run seed           # optional: seed sample data
npm start              # http://localhost:4000
```
### Frontend
```bash
cd frontend
npm install
npm run dev            # http://localhost:5173  (proxy -> backend /api)
```

## Features
- Kanban board: Applied → Interview → Offer → Rejected (drag & drop)
- Add candidate form, search by name, filter by role
- Analytics dashboard: counts by stage, counts by role, avg experience
- DB backed (MongoDB) with API endpoints
```
