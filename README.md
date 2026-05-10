# LeadFlow CRM — Full Stack Assignment

> **Stack:** React 18 + Vite + Tailwind CSS · Node.js + Express · PostgreSQL

---

## Project Structure

```
lead-crm/
├── backend/
│   ├── src/
│   │   ├── index.js          # Express app entry point
│   │   ├── db.js             # PostgreSQL pool (pg)
│   │   ├── migrate.js        # Auto-creates table + trigger on startup
│   │   └── routes/
│   │       └── leads.js      # All CRUD + stats routes
│   ├── .env.example
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── api/
    │   │   └── leads.js      # Axios API service (reads VITE_API_BASE_URL)
    │   ├── components/
    │   │   ├── AddLeadForm.jsx
    │   │   ├── LeadCard.jsx
    │   │   ├── SearchFilterBar.jsx
    │   │   ├── StatsBar.jsx
    │   │   ├── StatusBadge.jsx
    │   │   └── SourceBadge.jsx
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── .env.example
    ├── vite.config.js
    ├── tailwind.config.js
    └── package.json
```

---

## Quick Start

### 1 — PostgreSQL

Create a database:
```sql
CREATE DATABASE lead_crm;
```

### 2 — Backend

```bash
cd backend
cp .env.example .env        # fill in your DB credentials
npm install
npm run dev                 # runs on http://localhost:5000
```

The server auto-creates the `leads` table on first run.

### 3 — Frontend

```bash
cd frontend
cp .env.example .env        # set VITE_API_BASE_URL if needed
npm install
npm run dev                 # runs on http://localhost:5173
```

---

## Environment Variables

### Backend — `backend/.env`

| Variable      | Default       | Description              |
|---------------|---------------|--------------------------|
| `PORT`        | `5000`        | Express server port      |
| `DB_HOST`     | `localhost`   | PostgreSQL host          |
| `DB_PORT`     | `5432`        | PostgreSQL port          |
| `DB_NAME`     | `lead_crm`    | Database name            |
| `DB_USER`     | `postgres`    | Database user            |
| `DB_PASSWORD` | —             | Database password        |
| `FRONTEND_URL`| `http://localhost:5173` | CORS origin  |

### Frontend — `frontend/.env`

| Variable              | Default                        | Description         |
|-----------------------|--------------------------------|---------------------|
| `VITE_API_BASE_URL`   | `http://localhost:5000/api`    | Backend API base URL|

---

## API Reference

| Method   | Endpoint                    | Description              |
|----------|-----------------------------|--------------------------|
| `GET`    | `/api/leads`                | Get all leads (filterable via `?search=&status=&source=`) |
| `GET`    | `/api/leads/stats`          | Dashboard stats          |
| `POST`   | `/api/leads`                | Create a lead            |
| `PATCH`  | `/api/leads/:id/status`     | Update lead status       |
| `DELETE` | `/api/leads/:id`            | Delete a lead            |
| `GET`    | `/api/health`               | Health check             |

### POST `/api/leads` body
```json
{ "name": "Raj Sharma", "phone": "+91 98765 43210", "source": "Call" }
```

### PATCH `/api/leads/:id/status` body
```json
{ "status": "Converted" }
```

---

## Features

- ✅ Add lead (name, phone, source)
- ✅ View all leads in a responsive card grid
- ✅ Update lead status (Interested / Not Interested / Converted)
- ✅ Delete lead
- ✅ Form validation (frontend + backend)
- ✅ Search by name or phone
- ✅ Filter by status and source
- ✅ Dashboard stats (total, interested, converted, not interested)
- ✅ Loading skeletons & toast notifications
- ✅ `.env` config on both sides
