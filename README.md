# Scalable REST API with Authentication, RBAC, and Task CRUD

This project is a full-stack assignment submission built in the current folder. It includes:

- A versioned REST API with JWT authentication
- Role-based access control for `user` and `admin`
- CRUD operations for a secondary entity: `tasks`
- Validation, sanitization, structured error handling, and password hashing
- Swagger API docs and a Postman collection
- A basic frontend UI built with vanilla JavaScript for API testing

## Tech Stack

- Backend: Node.js, Express, Sequelize
- Database: SQLite for local evaluation, with structure ready to move to PostgreSQL/MySQL
- Auth: JWT + bcrypt password hashing
- Frontend: Vanilla JS, HTML, CSS
- Docs: Swagger UI + Postman collection

## Project Structure

```text
.
├── data/
├── docs/
├── public/
└── src/
    ├── config/
    ├── controllers/
    ├── docs/
    ├── middleware/
    ├── models/
    ├── routes/
    ├── scripts/
    ├── services/
    ├── utils/
    └── validators/
```

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create an environment file:

```bash
copy .env.example .env
```

3. Start the app:

```bash
npm run dev
```

4. Optional: seed an admin user:

```bash
npm run seed:admin
```

## Default URLs

- Frontend UI: `http://localhost:5000`
- API base: `http://localhost:5000/api/v1`
- Swagger docs: `http://localhost:5000/api-docs`
- Health check: `http://localhost:5000/health`

## Database Storage

- By default, SQLite uses your OS temp directory to avoid file-locking issues in restricted workspaces.
- To force a custom file path, set `DB_STORAGE` in `.env`, for example:

```bash
DB_STORAGE=./data/app.sqlite
```

## API Highlights

### Authentication

- `POST /api/v1/auth/register`
- `POST /api/v1/auth/login`
- `GET /api/v1/auth/me`

### Tasks

- `GET /api/v1/tasks`
- `POST /api/v1/tasks`
- `GET /api/v1/tasks/:id`
- `PUT /api/v1/tasks/:id`
- `DELETE /api/v1/tasks/:id`

### Admin

- `GET /api/v1/admin/users`

Only users with the `admin` role can access the admin route.

## Security Notes

- Passwords are hashed using `bcryptjs`
- JWT-based authentication protects private routes
- Role-based middleware guards admin-only endpoints
- Request validation is implemented with `express-validator`
- User-provided text is sanitized before persistence
- `helmet` is enabled for basic secure headers

## Scalability Notes

See [docs/scalability-note.md](./docs/scalability-note.md).

## Postman Collection

Import [docs/postman-collection.json](./docs/postman-collection.json) into Postman.

## Submission Notes

- The primary focus is the backend architecture and API behavior.
- The frontend is intentionally lightweight and exists to demonstrate the full flow.
- SQLite is used here to keep local evaluation friction low. The Sequelize-based structure makes migration to PostgreSQL or MySQL straightforward for production use.
