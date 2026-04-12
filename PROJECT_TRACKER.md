# PROJECT_TRACKER — Team & Task Management System

## Current Milestone
**M7 — Testing & Runnable Project**: Full test suite (Jest + Supertest) passing 22/22, both dev servers booting cleanly with zero-dep `sqljs` driver for instant local demo.

## Completed
- [x] M0 — Monorepo layout (apps/api, apps/web, packages/shared) + strict TS base config
- [x] M0 — Core domain interfaces: `IUser`, `ITask`, `ITeam`, enums, generic `IRepository<T, TId>`
- [x] M1 — NestJS API scaffold: Auth / Users / Teams / Tasks modules, TypeORM + PostgreSQL, Swagger, global ValidationPipe, exception filter, logging interceptor
- [x] M2 — Repository Pattern: generic `BaseRepository<T>` + concrete TypeORM repos
- [x] M3 — JWT Auth (register/login, bcrypt 12) + Passport strategy + RBAC `@Roles()` + `RolesGuard` + `@CurrentUser()` decorator
- [x] M4 — React + Vite + Tailwind + React Query + Axios + Zustand (persisted auth)
- [x] M5 — Kanban board page, TaskCard/KanbanColumn components, native HTML5 drag-and-drop → `PATCH /tasks/:id/status`
- [x] Strategy Pattern — `PrioritySortStrategy` for task ordering
- [x] M6 — `TasksGateway` + shared `TASK_EVENTS` contract + `useTaskSocket` hook; Vite WS proxy
- [x] Docker Compose (Postgres 16) + `.env.example`
- [x] Git repo initialized + hardened `.gitignore` (secrets, keys, dbs, AI caches)
- [x] M7 — Jest unit tests: `TasksService` (5), `PrioritySortStrategy` (2), `AuthService` (5) → **12/12**
- [x] M7 — Supertest E2E: `/auth` (5), `/tasks` (5) → **10/10**
- [x] M7 — `DB_DRIVER=sqljs` switch in `AppModule` for in-memory DB (tests + zero-dep dev)
- [x] M7 — Shared package compiled to CJS (`dist/`) for Node runtime resolution
- [x] M7 — Both dev servers verified running: API `:3000` + Swagger `/docs`, Web `:5174` (Vite proxy → API)
- [ ] M6 — WebSocket gateway for real-time task updates
- [ ] M7 — Unit tests (Jest) + E2E (Supertest), >80% coverage
- [ ] M8 — Dockerfile, docker-compose, CI (GitHub Actions)
- [ ] Tech debt: ESLint + Prettier + Husky pre-commit

## How to run locally
```bash
# install everything
npm install

# build the shared package once
npm --workspace packages/shared run build

# start API (in-memory db, no docker)
cd apps/api && DB_DRIVER=sqljs JWT_SECRET=dev-secret npx nest start
# API:     http://localhost:3000/api/v1
# Swagger: http://localhost:3000/docs

# start Web in another terminal
cd apps/web && npx vite
# Web: http://localhost:5173 (or next free port)

# tests
cd apps/api && npx jest --config jest.config.js          # 12 unit tests
cd apps/api && npx jest --config jest-e2e.config.js      # 10 e2e tests
```

## Grade Optimization
- **Generics**: `IRepository<TEntity, TId>` and `BaseService<T>` to show parametric polymorphism.
- **Design Patterns**: Repository, Unit of Work, Singleton (config), Factory (notification channels), Strategy (task-priority sorting).
- **Custom Decorators**: `@CurrentUser()`, `@Roles()`, `@AuditLog()` — demonstrates metadata reflection.
- **Middleware / Interceptors**: Logging, request-ID, transform, exception filter.
- **DTO Validation**: `class-validator` + `class-transformer` with whitelist.
- **OpenAPI**: Swagger auto-docs — strong demo artifact for the defense.
- **Diagrams**: Include ER + C4 component diagrams in `/docs`.
- **Testing Pyramid**: Unit → Integration → E2E, documented coverage report.
