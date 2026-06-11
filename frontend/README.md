# CIT Careers Full-Stack Application

This project merges the existing vacancy/login React flow with the candidate details form and a Python/PostgreSQL backend.

## Workflow

1. Vacancy page
2. Job description page
3. Login page
4. Personal details form
5. Professional details form
6. Filling out details form
7. Application Dashboard with the vacancy page shown as a top banner and the status message `Form has been submitted.`

## Run PostgreSQL

```bash
docker compose up -d postgres
```

## Run Backend

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
$env:DATABASE_URL="postgresql://postgres:password@localhost:5432/cit_careers"
uvicorn main:app --reload --host 127.0.0.1 --port 8000
```

API docs are available at `http://127.0.0.1:8000/docs`.

## Run Frontend

```bash
cd frontend
npm install
npm run dev
```

Open `http://127.0.0.1:5173`.

## Backend Endpoints

- `GET /api/health`
- `POST /api/auth/login`
- `POST /api/applications`
- `GET /api/applications/me`

The demo login creates or reuses a user by email and returns a bearer token. Applications are stored in PostgreSQL as normalized user rows plus JSONB application sections for vacancy, personal, professional, and final details.
