# VisaGlobe Hub

Global Visa, Career & Travel Intelligence Portal — a full-stack directory for visa policies, job portals, and travel insights.

## Stack

- **Frontend:** Next.js 15 (App Router), TypeScript, Tailwind CSS, Lucide React
- **Backend:** FastAPI (async), SQLAlchemy, SQLite (default) or PostgreSQL
- **Data:** Germany & United Arab Emirates seed countries included

## Project Structure

```
VisaGlobe-Hub/
├── backend/          # FastAPI API
├── frontend/         # Next.js web app
└── docker-compose.yml
```

## Quick Start (Windows PowerShell)

### 1. Backend

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
copy .env.example .env
uvicorn app.main:app --reload --port 8000
```

API docs: http://localhost:8000/docs

### 2. Frontend (new terminal)

```powershell
cd frontend
npm install
copy .env.local.example .env.local
npm run dev
```

App: http://localhost:3000

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/health` | Health check |
| GET | `/api/countries` | List/search countries (`?q=germany`) |
| GET | `/api/countries/{slug}` | Full country profile |

## Optional: PostgreSQL

```powershell
docker compose up -d
```

Set in `backend/.env`:

```
DATABASE_URL=postgresql+asyncpg://postgres:postgres@localhost:5432/visaglobe
```

## Sample Country URLs

- http://localhost:3000/country/germany
- http://localhost:3000/country/united-arab-emirates
