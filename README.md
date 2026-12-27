# Notes — Angular + Express Sample

A small full-stack TypeScript sample: an Angular 20 SPA talking to an Express REST API backed by MySQL.
It covers reactive forms, a signal-based NgRx store, JWT access + rotating refresh tokens stored in an HttpOnly cookie, per-user note ownership checks, and unit/HTTP tests on both sides.

Most of my production Angular work is in private enterprise repos, so this project is a clean, self-contained example of the patterns I use.

## Stack

- **Frontend:** Angular 22.1.3, TypeScript, Reactive Forms, `@ngrx/signals`, Angular `@Service()`, PrimeNG, RxJS
- **Backend:** Node.js, Express 4, TypeScript, `mysql2`, `bcryptjs`, `jsonwebtoken`
- **Tests:** Jest, `ng-mocks` (`MockBuilder`, `MockInstance`), `HttpTestingController`, `supertest`

## Structure

```
notes-angular-express/
├── backend/
│   ├── schema.sql            # MySQL tables
│   └── src/
│       ├── config.ts         # env-based configuration
│       ├── data/             # MySQL stores and connection pool
│       ├── middleware/       # JWT guard, note ownership, errors, async wrapper
│       ├── routes/           # /api/auth and /api/notes
│       ├── controllers/      # request handling for notes
│       ├── services/         # note business logic
│       └── __tests__/        # supertest + Jest route tests
└── frontend/
    └── src/app/
        ├── core/             # auth service, HTTP interceptor, notes service, models
        ├── features/         # login, notes list, create-note dialog, navigation
        ├── shared/           # confirmation modal
        └── store/            # NgRx signal store for notes
```

## Setup

Requires Node 20+ and MySQL 8+.

```bash
# 1. Database
mysql -u root -p < backend/schema.sql

# 2. Backend
cp backend/.env.example backend/.env   # set DB_PASSWORD and JWT secrets
cd backend && npm install && npm run dev

# 3. Frontend (second terminal)
cd frontend && npm install && npm start
```

Frontend runs at http://localhost:4200, backend at http://localhost:3000.
Register a user in the UI, then create, favourite and delete notes. All notes are scoped to the signed-in user.

## API

| Method | URL                | Description                         |
|--------|--------------------|-------------------------------------|
| GET    | `/api/health`      | Health check                        |
| POST   | `/api/auth/register` | Register a user                   |
| POST   | `/api/auth/login`  | Issue access token + refresh cookie |
| POST   | `/api/auth/refresh`| Rotate access & refresh tokens      |
| POST   | `/api/auth/logout` | Clear the refresh token             |
| GET    | `/api/notes`       | List the current user's notes       |
| POST   | `/api/notes`       | Create a note                       |
| GET    | `/api/notes/:id`   | Get one note (owner only)           |
| PUT    | `/api/notes/:id`   | Update a note (owner only)          |
| PATCH  | `/api/notes/:id`   | Set `favourite` (owner only)        |
| DELETE | `/api/notes/:id`   | Delete a note (owner only)          |

`/api/notes` requires `Authorization: Bearer <accessToken>`.

## Tests

```bash
cd backend && npm test    # 8 tests — auth guard, validation, ownership, CRUD routes
cd frontend && npm test   # 9 tests — components with ng-mocks, reactive forms, HTTP service
```

Backend tests mock the MySQL stores, and frontend tests mock HTTP, so both suites run without a database or a browser.

```bash
cd backend && npm run build
cd frontend && npm run build
```
