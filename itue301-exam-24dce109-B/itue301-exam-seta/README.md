# Hospital Appointment System — ITUE301 Set A

A Hospital Appointment System built with React (frontend), Express.js (backend) and MongoDB with Mongoose (database).

## Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Runs on http://localhost:5173 by default (Vite).

## Backend Setup

```bash
cd backend
npm install
npm start
```

Runs on http://localhost:5000 by default. Use `npm run dev` instead if you want auto-restart via nodemon.

## MongoDB Setup

1. Create a free MongoDB Atlas cluster (or use a local MongoDB instance).
2. Copy `backend/.env.example` to `backend/.env`.
3. Set `MONGO_URI` in `backend/.env` to your connection string.
4. Start the backend — it will connect automatically and seed a few sample doctors on first run.

## Required Environment Variables

Set these in `backend/.env` (never commit this file — only `.env.example` is committed):

| Variable    | Description                          |
|-------------|---------------------------------------|
| MONGO_URI   | MongoDB connection string             |
| PORT        | Port for the Express server (default 5000) |

## API Endpoints

| Method | Endpoint               | Description                  |
|--------|-------------------------|-------------------------------|
| GET    | /api/v1/appointments    | Get all appointments          |
| POST   | /api/v1/appointments    | Create a new appointment      |
| GET    | /api/v1/doctors         | Get all doctors               |
| GET    | /api/v1/patients        | Get all patients (helper)     |
| POST   | /api/v1/patients        | Create a patient (helper)     |
