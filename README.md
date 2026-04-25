# Sharq University Admission Portal

Unified portal for the Sharq University admissions process. Single FastAPI backend (admin + applicant API) and a single React frontend (admin dashboard + applicant cabinet).

```
sharqqabul/
├── docker-compose.yaml         # postgres + backend + frontend
├── backend/                    # FastAPI app
│   ├── main.py
│   ├── requirements.txt
│   ├── Dockerfile
│   ├── alembic.ini
│   ├── migrations/             # Alembic versions
│   ├── sharq_models/           # SQLAlchemy models (vendored)
│   ├── admin_src/              # admin routes (prefix /api)
│   │   ├── api/  schemas/  service/  utils/  core/  templates/  dto/
│   └── user_src/               # applicant routes (prefix /api/user)
│       ├── api/  schemas/  service/  clients/  utils/  core/  templates/
└── frontend/                   # Vite + React + Tailwind
    └── src/
        ├── App.jsx
        ├── routes/
        ├── layouts/            # AuthShell, AdminShell, CabinetShell
        ├── components/         # Sidebar, TopBar, ui/*
        ├── pages/
        │   ├── admin/          # admin pages
        │   ├── cabinet/        # applicant cabinet pages
        │   ├── LoginPage, RegisterPage, VerifySMSPage, ...
        ├── Api/                # axios + entity API modules
        └── lib/                # auth, nav, cx
```

---

## 1. Developer Setup

### Requirements

- Docker Desktop (≥ 24) with Docker Compose v2
- Free ports: `5173` (frontend), `8000` (backend), `5455` (postgres)
- Git (for cloning)

If you prefer running natively without Docker, you also need:
- Python 3.12, PostgreSQL 16, Node 20+

### Quick start (Docker — recommended)

```bash
git clone <repo-url> sharqqabul
cd sharqqabul

cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env

docker compose up --build -d
```

First boot:

```bash
# create database schema
docker compose exec backend alembic upgrade head

# bootstrap the first admin (only allowed when no admin exists)
curl -X POST http://localhost:8000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"phone_number":"998900000000","password":"admin123","role_id":2}'
```

Open:
- Frontend: http://localhost:5173
- Backend OpenAPI docs: http://localhost:8000/docs (basic-auth: `DOCS_USERNAME` / `DOCS_PASSWORD` from `.env`)
- Postgres: `localhost:5455`, user/password from `.env`

### Environment variables

`backend/.env` (see `backend/.env.example` for the full list):

| Variable | Purpose |
|----------|---------|
| `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME` | Postgres connection. Inside docker compose, backend overrides `DB_HOST=db`, `DB_PORT=5432` automatically. |
| `ACCESS_SECRET_KEY`, `ACCESS_TOKEN_EXPIRE_MINUTES`, `ALGORITHM` | JWT signing |
| `DOCS_USERNAME`, `DOCS_PASSWORD` | Basic auth gate on `/docs` |
| `BASE_URL` | Public backend URL (used in templates and AMO sync) |
| `AMO_CRM_BASE_URL`, `AMO_CRM_TOKEN` | AMO CRM lead sync (optional — leave token empty to skip) |
| `SMS_BASE_URL`, `SMS_SENDER`, `SMS_API_KEY`, `SMS_CALLBACK_URL` | Eskiz SMS provider |
| `SMS_DEV_MODE` | `true` → no real SMS; verification code printed to backend logs. Set `false` once Eskiz creds are valid. |
| `PASSPORT_DATA_BASE_URL`, `PASSPORT_DATA_USERNAME`, `PASSPORT_DATA_PASSWORD` | External passport lookup (currently bypassed; manual entry instead). Safe to leave empty. |

`frontend/.env`:

| Variable | Purpose |
|----------|---------|
| `VITE_API_URL` | Backend base URL (default: `http://localhost:8000`) |

### Common dev commands

```bash
# tail logs
docker compose logs -f backend
docker compose logs -f frontend

# restart only one service
docker compose restart backend
docker compose restart frontend

# read SMS verification code (when SMS_DEV_MODE=true)
docker compose logs backend --tail 50 | grep "SMS DEV"

# psql shell
docker compose exec db psql -U db -d sharq

# new alembic migration
docker compose exec backend alembic revision --autogenerate -m "describe change"
docker compose exec backend alembic upgrade head

# rebuild backend image after dependency change
docker compose build backend && docker compose up -d backend
```

### Native (non-Docker) run

Backend:

```bash
cd backend
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
export DB_HOST=localhost DB_PORT=5455  # match your postgres
alembic upgrade head
uvicorn main:app --reload --port 8000
```

Frontend:

```bash
cd frontend
npm install
npm run dev   # http://localhost:5173
```

### Project conventions

- API: backend serves admin under `/api/...` and applicant under `/api/user/...`. Don't reuse paths across the two — collisions caused the original bug fix.
- Frontend pages live in `pages/admin/` (admin-only, wrapped by `AdminShell`) and `pages/cabinet/` (applicant-only, wrapped by `CabinetShell`). Auth pages render inside `AuthShell`.
- All UI primitives in `components/ui/*.jsx`. Use them — don't sprinkle `<button>` / `<input>` directly. New pages should look consistent without ad-hoc styling.
- Tailwind tokens defined in `tailwind.config.js`: `brand-*` (blue), `accent-*` (cyan), `surface-*`. Avoid hex literals in JSX.

---

## 2. Usage flows

### 2.1 Applicant flow (`/cabinet`)

1. Open http://localhost:5173 → redirected to `/login`.
2. Click **Ro'yxatdan o'tish** → `/register`.
3. Enter phone (`+998…`) and password → submit. Server sends an SMS verification code (or prints it to backend logs in dev mode).
4. On `/verify-sms`, enter the 4-digit code → account created, JWT stored, redirect to `/cabinet`.
5. **Cabinet home** shows a 5-step progress timeline (Register ✓ → Passport → Study → Application → Contract). Hero card highlights the next step.
6. **Pasport ma'lumotlari** (`/cabinet/passport`) — fill the 16-field passport form (no external API required). Once saved, page becomes read-only.
7. **Ta'lim ma'lumotlari** (`/cabinet/study-info`) — pick education type, study form, study direction (cascaded by form), study type, language, graduation year, optional certificate / DTM links.
8. **Ariza** (`/cabinet/application`) — review-only screen. If passport + study info exist, click **Arizani yuborish** (`POST /api/user/application/create`).
9. **Shartnoma** (`/cabinet/contract`) — once admin generates contracts, two PDF download buttons appear (two-side / three-side).
10. **Profil** (`/cabinet/profile`) — passport summary + logout.

Forgot password: `/forget-password` → SMS code → `/reset-password` → new password.

### 2.2 Admin flow (`/admin`)

1. Login with admin credentials at `/login`. Role is auto-detected; admins land on `/admin`.
2. **Boshqaruv paneli** (`/admin`) — KPI cards (passport, applications, contracts, directions), recent applications, quick action panel.
3. **Arizalar** (`/admin/applications`) — applicant list with filters (name, surname, JSHSHIR, region, study form), pagination, Excel export. Click **Tasdiqlash** on a row → modal with course level → calls `POST /api/contract` to generate two-side + three-side PDFs and update AMO CRM lead status.
4. **Foydalanuvchilar** (`/admin/users`) — applicant explorer with passport/study filters, detail drawer with role-assignment workflow.
5. **Shartnomalar** (`/admin/contracts`) — generated contracts table with per-row PDF download.
6. **Ma'lumot bazasi** (reference data) — full CRUD pages for:
   - Ta'lim yo'nalishlari (`/admin/reference/study-direction`) — multi-field (name, code, exam, contract sum, years, form).
   - Ta'lim shakli, Ta'lim turi, Ta'lim tili, Bitirgan ta'lim turi (`/admin/reference/study-form|study-type|study-language|education-type`) — single-field forms.
   - Rollar (`/admin/reference/role`).
7. **Sozlamalar** (`/admin/settings`) — placeholder (Phase 7 plan).

### 2.3 Adding more admins

`POST /api/auth/register` is gated:

- If **no admin exists** in the DB, the endpoint is **unauthenticated** (bootstrap mode) — first admin can register itself.
- If **at least one admin exists**, the endpoint requires `Authorization: Bearer <admin-token>`.

To create a second admin:

```bash
TOKEN=$(curl -s -X POST http://localhost:8000/api/auth/login \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "username=998900000000&password=admin123" \
  | python -c "import sys,json; print(json.load(sys.stdin)['access_token'])")

curl -X POST http://localhost:8000/api/auth/register \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"phone_number":"998900000001","password":"new-admin-pw","role_id":2}'
```

---

## 3. Architecture notes

- **Single backend, two route trees.** `admin_src/` and `user_src/` are two Python packages mounted under different prefixes by `backend/main.py`. They share the same `sharq_models/` ORM package and the same database connection.
- **Models are owned by `sharq_models/`.** Both route trees import from there. Alembic uses `sharq_models.database.Base.metadata` as `target_metadata`.
- **Auth.** JWT with HS256, signed with `ACCESS_SECRET_KEY`. Token claims: `sub` (phone number), `role_id`, `exp`. Frontend decodes the JWT (no introspection call) and routes by role.
- **Role bootstrap.** First admin can self-register. After that the endpoint requires `require_roles(["admin"])`.
- **AMO CRM sync** fires on contract generation (admin "Tasdiqlash" action). It moves the lead to the contract pipeline. Failures inside AMO are non-fatal: the local DB write still succeeds.
- **SMS dev mode.** When `SMS_DEV_MODE=true`, `SMSService.send_sms` returns success and prints the code to backend stdout — convenient for local development with no Eskiz credentials.
- **Frontend redirects.** Old paths (`/dashboard`, `/passport`, `/list-application`, `/profile`, …) are kept as `<Navigate>` redirects in `routes/index.jsx` so any external link continues to work.

---

## 4. Next-phase plan (not yet implemented)

These are documented so a future team can pick them up. Each phase is roughly 1–2 days of work and can ship independently. Order matches priority.

### Phase 3 — Status workflow + rejection
- Add `Application.status` enum: `submitted | under_review | approved | rejected | contract_pending | contract_signed`.
- Add `rejection_reason`, `decision_at`, `decision_by_user_id` columns.
- Add `application_status_history` table for an audit trail.
- New endpoints: `POST /api/applications/{id}/approve`, `POST /api/applications/{id}/reject`, `GET /api/applications/{id}/history`.
- Frontend: `<StatusBadge>` is already in place — wire it on the applications table; add an "Approve / Reject" modal with a reason textarea; show a per-application timeline component.

### Phase 4 — Document uploads
- New endpoint `POST /api/user/uploads/{passport_photo|certificate|dtm_sheet}` accepting multipart files (validate ext + size, save under `uploads/users/{user_id}/...`). The static mount at `/uploads` already exists in `main.py`.
- Add `<FileDropzone>` UI component, wire it into `PassportPage` (photo) and `StudyInfoPage` (certificate, DTM sheet).
- Optional: env-flag-gated S3/MinIO backend (`UPLOADS_BACKEND=local|s3`) before going to production.

### Phase 5 — Analytics dashboard
- Backend endpoints `GET /api/admin/analytics/funnel` (counts at each stage), `GET /api/admin/analytics/timeseries`, `GET /api/admin/analytics/breakdown?by=study_form|...`.
- Add `recharts` to `frontend/package.json`. Replace the static KPI cards on `AdminDashboard` with real funnel + 7-day stacked bar + breakdown pie.

### Phase 6 — Notifications
- New `notifications` table (`user_id`, `kind`, `title`, `body`, `read_at`, `created_at`).
- Endpoints `GET /api/user/notifications`, `POST /api/user/notifications/{id}/mark_read`, `POST .../mark_all_read`.
- Hook on application submit / approve / reject / contract ready. Send a templated SMS at the same time (re-uses `SMSService`).
- Frontend: wire the bell icon in `TopBar` to a Headless UI `Popover` driven by react-query polling.

### Phase 7 — i18n + Settings + polish
- Wire `LanguageContext` properly. Add `frontend/src/i18n/{uz,ru,en}.json`. Replace hardcoded Uzbek strings progressively. Add a language switcher in `TopBar`.
- Add a `settings` k/v table + `GET/PUT /api/admin/settings`. Initial keys: `registration_open: bool`, `current_admission_year: str`. The register endpoint reads `registration_open` and 403s when off.
- Mobile pass: sidebar collapses to a bottom-tab on `<sm`; `DataTable` renders cards below `md`.

### Phase 8 — Nice-to-have
- Bulk actions on the applications table (bulk approve, bulk export selected rows).
- Saved filters per admin (`UserPreference(user_id, key, value_json)`).
- Excel import for reference data (`POST /api/{entity}/import`).
- Generic audit log via SQLAlchemy event listeners (`AuditLog(actor, action, entity, entity_id, payload_json, created_at)`).
- Per-applicant timeline endpoint that unions registration / passport / study / application / status-history events.
- Promo code redemption breakdown on the dashboard.
- Re-open application flow for rejected applicants whose reason is `data_correction`.

### Known risks / open questions

- **Status backfill**: when introducing the `status` enum (Phase 3), legacy rows where `StudyInfo.is_approved=true` should map to `APPROVED` only when a `Contract` row also exists; otherwise leave as `SUBMITTED` to avoid promoting stale records.
- **AMO CRM side effects on reject**: current AMO sync fires only on contract generation. Make sure the new reject endpoint does not create a lead, and re-approval after a reject does not double-create.
- **`is_approved` deprecation window**: every approve/reject service call must keep `StudyInfo.is_approved` in sync with the new enum until all admin filters cut over.
- **File storage volume**: `uploads/` lives inside the backend container; under load (DTM scans + certificates) this can grow into hundreds of GB. Plan an S3/MinIO backend before go-live.
- **SMS rate limiting**: register endpoint has none. Add a token-bucket limiter (per phone + IP) before opening to public traffic.

---

## 5. Default credentials (development only)

| Role | Phone | Password |
|------|-------|----------|
| Admin | `998900000000` | `admin123` |

Set via the bootstrap call described in §1. **Change immediately** in any non-dev environment. There is no UI for changing an admin's password — use the SMS reset flow with that phone number, or update directly via SQL.

---

## 6. Troubleshooting

| Symptom | Likely cause | Fix |
|---------|--------------|-----|
| Backend container exits on startup with `extra_forbidden` Pydantic error | Old Settings classes had `extra="forbid"`. Fixed in current code (`extra="ignore"`). Pull latest. | Rebuild backend image. |
| `POST /api/user/sms/send-verification` returns 500 with `Bearer tokenini olib bo'lmadi` | Eskiz credentials wrong. | Set `SMS_DEV_MODE=true` until valid creds available. |
| Frontend renders blank / `/register` shows 404 | Vite cached transform on Docker bind mount (Windows host) | `docker compose restart frontend`. Polling is enabled in `vite.config.{js,ts}` so subsequent edits should HMR fine. |
| `POST /api/user/passport_data/create` returns 500 with Pydantic validation errors | Frontend sending only 2 fields | Send the full `PassportDataCreateRequest` payload (all fields from the form). |
| Admin sees "404 - Sahifa topilmadi" after login | Old role redirect logic | Confirmed fixed; admins land on `/admin`. Hard refresh browser. |
| `applications` endpoint returns 500 | `image_path` was non-nullable on response schema | Already nullable; if you re-introduce schema changes, keep optional fields optional. |

---

## License / handover

The codebase is provided to Sharq University for internal use. Maintain ownership of `ACCESS_SECRET_KEY`, `AMO_CRM_TOKEN`, `SMS_API_KEY`, and database credentials — never commit them. Rotate them before production.
