# Warframe Build Planner

A solo, open-source web app for creating, managing, tracking, and sharing Warframe builds.

- [Project Plan](./docs/plan.md)
- [Style Guide](./docs/STYLE_GUIDE.md)

## Stack

- **Frontend:** Vue 3 + TypeScript + Vite + Bulma + Pinia + Vue Router
- **Backend:** Node.js + Express + TypeScript + PostgreSQL + Prisma

## Quick Start

### Prerequisites

- Node.js 20+
- pnpm 9+
- Docker (for local PostgreSQL)

### 1. Clone and install

```bash
git clone <repo-url>
cd Warframe-Build-Planner
pnpm install
```

### 2. Start the database

```bash
pnpm run db:dev
```

This starts a local Postgres container using Docker Compose.

### 3. Configure environment

Copy the backend and frontend environment examples:

```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

Then adjust values as needed.

### 4. Run database migrations

```bash
pnpm run db:migrate
```

### 5. Start the dev servers

```bash
pnpm run dev
```

This runs the frontend and backend concurrently.

## Scripts

- `pnpm run dev` — start frontend and backend in dev mode
- `pnpm run build` — build frontend and backend for production
- `pnpm run db:dev` — start the local PostgreSQL container
- `pnpm run db:migrate` — apply Prisma migrations
- `pnpm run db:studio` — open Prisma Studio
- `pnpm run lint` — lint frontend and backend
- `pnpm run format` — format frontend and backend

## License

[MIT](./LICENSE)

This is an unofficial fan project and is not affiliated with Digital Extremes or Warframe.
