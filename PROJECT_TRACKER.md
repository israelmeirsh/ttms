# PROJECT_TRACKER — Team & Task Management System

## Current Milestone
**M6 — Real-time updates**: WebSocket gateway (socket.io, `/tasks` namespace) broadcasts `task.created|updated|deleted` to `team:{id}` rooms; frontend `useTaskSocket` hook invalidates React Query cache on events.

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
- [x] Git repo initialized + initial commit
- [ ] M6 — WebSocket gateway for real-time task updates
- [ ] M7 — Unit tests (Jest) + E2E (Supertest), >80% coverage
- [ ] M8 — Dockerfile, docker-compose, CI (GitHub Actions)
- [ ] Tech debt: ESLint + Prettier + Husky pre-commit

## Grade Optimization
- **Generics**: `IRepository<TEntity, TId>` and `BaseService<T>` to show parametric polymorphism.
- **Design Patterns**: Repository, Unit of Work, Singleton (config), Factory (notification channels), Strategy (task-priority sorting).
- **Custom Decorators**: `@CurrentUser()`, `@Roles()`, `@AuditLog()` — demonstrates metadata reflection.
- **Middleware / Interceptors**: Logging, request-ID, transform, exception filter.
- **DTO Validation**: `class-validator` + `class-transformer` with whitelist.
- **OpenAPI**: Swagger auto-docs — strong demo artifact for the defense.
- **Diagrams**: Include ER + C4 component diagrams in `/docs`.
- **Testing Pyramid**: Unit → Integration → E2E, documented coverage report.
