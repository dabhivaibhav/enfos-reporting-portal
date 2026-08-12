# Enfos Reporting Portal

An internal reporting portal: a React + TypeScript frontend backed by a Java/Spring Boot API. Users land on a reporting homepage, search the available reports, and open any one of them to explore its data in an interactive table.

Three reports are available: **Users**, **Departments**, and **Projects**.

---

## Screenshots

**Landing page** — the report catalogue, with row counts and last-updated times.

![Landing page](screenshots/01-landing-page.png)

**Search** — filters the catalogue by report name as you type.

![Searching the report catalogue](screenshots/02-search-filter.png)

**Report table** — sortable columns, pagination, status chips, and `—` where a project has no end date.

![Projects report](screenshots/05-projects-report.png)

**Not found** — an unknown report id renders an error with a route back.

![Unknown report](screenshots/06-report-not-found.png)

The remaining captures — [Users](screenshots/03-users-report.png) and [Departments](screenshots/04-departments-report.png) — are in [`screenshots/`](screenshots).

---

## Quick start (single command)

Pick whichever path suits the machine — both build and run the **whole stack** from a clean checkout.

### Option A — Docker (nothing installed but Docker)

```bash
docker compose up --build
```

### Option B — no Docker (JDK 17+ and Node 20+)

macOS / Linux:

```bash
./run.sh
```

Windows:

```bash
run.bat
```

Either way, open **http://localhost:3000**.

| Service | URL |
|---|---|
| Frontend | http://localhost:3000 |
| Backend API | http://localhost:8080 |

Stop with `docker compose down` (Option A) or `Ctrl+C` (Option B).

### Prerequisites

| Option | Required | Explicitly *not* required |
|---|---|---|
| **A — Docker** | Docker Desktop (Compose v2) | Java, Node |
| **B — scripts** | JDK 17+, Node 20+ | Docker, Maven |

Maven is never required: the project ships the Maven wrapper (`mvnw`), which downloads the correct Maven version on first run. npm ships with Node, and React is installed by `npm install` — neither is a separate prerequisite.

Both scripts check for Java and Node up front and fail with a clear message rather than a stack trace if either is missing.

---

## Running the services individually

Useful when iterating on one side. Backend (from `backend/`):

```bash
./mvnw spring-boot:run
```

Frontend (from `frontend/`, in a second terminal):

```bash
npm install && npm run dev
```

The dev server runs on http://localhost:3000 and talks to http://localhost:8080 by default. Override with `VITE_API_BASE_URL` if your API runs elsewhere.

> On Windows PowerShell the wrapper is invoked as `.\mvnw` (backslash); `./mvnw` is Git Bash syntax.

---

## API

| Method | Endpoint | Returns |
|---|---|---|
| GET | `/api/reports` | Metadata for every available report |
| GET | `/api/reports/users` | Users report rows |
| GET | `/api/reports/departments` | Departments report rows |
| GET | `/api/reports/projects` | Projects report rows |

`GET /api/reports` returns the catalog the landing page renders:

```json
[
  {
    "id": "users",
    "name": "Users",
    "description": "People with access to the system, their roles and account status.",
    "lastUpdated": "2026-08-10T09:30:00Z",
    "rowCount": 14
  }
]
```

### Report columns

| Users | Departments | Projects |
|---|---|---|
| User ID | Department ID | Project ID |
| Name | Department Name | Project Name |
| Email | Manager | Department |
| Role | Employee Count | Owner |
| Status | Location | Status |
| Created Date | | Start / End Date |

---

## Project structure

Both sides are organised **by feature, not by technical layer**, so adding a fourth report means adding a folder rather than editing existing ones.

```
backend/src/main/java/com/enfos/reporting/
├── common/          # CORS config, error handling, the ReportProvider contract
├── catalog/         # GET /api/reports  (discovers providers, knows no report by name)
├── users/           # Controller + Provider + DTO
├── departments/     # Controller + Provider + DTO
└── projects/        # Controller + Provider + DTO

frontend/src/
├── app/             # App shell: router, providers
├── shared/          # Feature-agnostic: theme, HTTP client, state views, header
└── features/
    ├── reportCatalog/   # Landing page: card grid + search
    └── reportDetail/    # Table view + the report registry
```

### How a new report gets added

**Backend** — create a package with a `ReportProvider` implementation and a controller. `ReportCatalogService` receives `List<ReportProvider<?>>` by constructor injection, so Spring discovers the new report automatically and `/api/reports` picks it up with no edit to existing code.

**Frontend** — add one entry to `REPORT_REGISTRY` in `features/reportDetail/reportRegistry.tsx` with the endpoint, id field, and column definitions. That registry is the only place that maps a report id to its API path and table layout.

---

## Design decisions

**Four explicit endpoints instead of one templated `/api/reports/{id}`.** The spec fixes these four routes, so each report package owns its own thin controller. The shared behaviour lives behind the `ReportProvider` interface instead of in a single growing controller.

**TanStack Query for server state.** Loading, error, and retry semantics come from one place rather than being hand-rolled per page with `useEffect`. Cached catalog data also means opening a report and going back is instant.

**MUI X DataGrid for the tables.** Sorting and pagination out of the box, which is what makes the tables genuinely interactive without hand-writing that logic.

**The detail route is code-split.** The grid is only needed once a report is opened, which keeps the initial bundle at ~443 kB (139 kB gzipped) instead of ~895 kB.

**Dates are formatted from raw ISO strings.** `formatIsoDate` parses `yyyy-MM-dd` into local date parts directly rather than via `new Date(string)`, which would shift a date across a timezone boundary and display the wrong day.

---

## UI states

| State | Where to see it |
|---|---|
| Loading | Skeleton cards on the landing page; grid loading overlay on a report |
| Empty (no data) | Open a report whose provider returns no rows (see below) |
| Empty (no search match) | Type a term matching no report name, e.g. `payroll` |
| Error | Stop the backend and reload, or click a report while it is down |
| Not found | Visit `/reports/payroll` — an id with no registry entry |

**To reproduce the error state:** with the stack running, stop the backend (`docker compose stop backend`) and reload the page. The portal shows a message and a **Retry** button; restart the backend (`docker compose start backend`) and click Retry to recover without a page refresh.

**To reproduce the empty-data state:** empty the list in any provider, e.g. `UserReportProvider.users`, and restart the backend.

---

## Tests

Backend (from `backend/`):

```bash
./mvnw test
```

Five MockMvc tests across four classes: one per endpoint asserting status and that every required column is present in the payload, plus a check that an unknown report path returns a 404 rather than being converted into a 500 by the global handler.

Frontend (from `frontend/`):

```bash
npm test
```

Nine component tests covering the landing page (render, search filter, no-match empty state, no-reports empty state, error state) and the report detail page (rows render, empty state, retryable error state, unknown report id).

---

## Assumptions & tradeoffs

- **In-memory mock data, no database.** The spec allows it and it keeps the reviewer's setup to a single command. Each provider owns its own dataset, so swapping in a repository later is a change inside one class per report.
- **Only the specified columns are returned**, plus a `rowCount` on the catalog metadata to make the landing cards more informative. No speculative extra fields.
- **Search filters the report catalog, not rows within a report.** That is what the spec's "search / filter reports by name" describes. In-table filtering was left out deliberately; DataGrid's column sorting is enabled.
- **No authentication or authorisation.** Out of scope for the assessment; every report is visible to everyone.
- **Filtering happens client-side** because the catalog is three items. With a larger catalog this would move to a query parameter on `/api/reports`.
- **Test coverage is deliberately narrow** — the endpoint contracts and the UI states named in the brief, rather than exhaustive unit tests. This is a time-boxed exercise.
- **Projects can have a null end date** (still running). The table renders these as `—` rather than hiding the column.
- **`Instant`/`LocalDate` serialise as ISO-8601 strings**, not epoch numbers, so the payload stays readable and the client formats for display.
