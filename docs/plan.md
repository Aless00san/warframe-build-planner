# Warframe Build Planner — Project Plan

## Project Overview

A **solo, open-source** web application for creating, managing, tracking, and sharing Warframe builds. The MVP focuses on Warframe and weapon builds with mod, arcane, forma, polarity, and helminth selection, plus a public build feed and farm-info panel for required items.

- **License:** MIT
- **Target audience:** Warframe players looking for a simple, shareable build planner
- **Monetization:** none for MVP; donation/premium optional far future

## Project Documentation

- [Style Guide](./STYLE_GUIDE.md) — coding conventions for Vue, TypeScript, backend, and Git.
- [Project Plan](./plan.md) — this document, including the data package strategy and web app plan.

## MVP Scope

- Create / edit / delete **Warframe builds**  
  (mods, arcanes, forma, polarities, helminth ability, max-level stats)
- Create / edit / delete **weapon builds** (primary, secondary, melee, incarnon, rivens)  
  → weapon stats shown as a "coming soon" placeholder box for the MVP
- Build visibility: **private**, **unlisted** (link-only), **public**
- Public build **feed** with search & filters
- **Favorites, likes, and ratings** on public builds
- **Embeddable build cards** for forums/Discord
- **Farm info** for required items/mods (drop locations + tradeable status)
- User profiles showing a user's public builds
- Authentication via email/password and OAuth (Google, Discord)

## Out of Scope (Future Roadmap)

- Advanced DPS/TTK simulation
- Inventory/"owned item" tracking
- Companion, Necramech, Archwing, Operator builds
- Comments, following, collections/loadouts
- Build version history and diff
- Mobile native app

## Data Sources

### Static Game Data

#### WFCD / warframe-items ⭐⭐⭐⭐⭐
Foundation for all static game data.
Includes: Warframes, Weapons, Mods, Arcanes, Companions, Relics, Resources, Missions, Damage types, Mastery requirements, Polarities, Images.
Repository: https://github.com/WFCD

#### WFCD / warframe-drop-data ⭐⭐⭐⭐⭐
Structured drop locations for: Mods, Blueprints, Resources, Rotation rewards, Relics.

#### WFCD / warframe-worldstate-parser ⭐⭐⭐⭐☆
Live game information: Sorties, Archon Hunts, Steel Path Incursions, Fissures, Nightwave, Invasions, Alerts.

#### WFCD / warframe-worldstate-data
Static lookup data used by the world state parser.

#### WFCD / warframe-relic-data
Relic contents, vault status, era information, drop chances.

#### WFCD / arsenal-parser
Parses Arsenal-related data for equipment and build metadata.

### Pricing / Trade API

#### Warframe.Market API
Useful for: Platinum prices, buy/sell orders, market statistics, Ducat values, tradeable items.

## Tech Stack

### Frontend

- **Vue 3** with Composition API and `<script setup>`
- **TypeScript**
- **Vite** (build tool and dev server)
- **Vue Router 4** for SPA routing
- **Pinia** for state management
- **Bulma CSS** for UI components
- **Axios** for HTTP requests
- **Zod** for client-side form validation (shared schemas with backend if possible)

### Backend

- **Node.js** + **Express 4**
- **TypeScript**
- **PostgreSQL** database
- **Prisma** ORM (migrations, type-safe queries, relations)
- **Zod** for request validation
- **Passport.js** for Google/Discord OAuth strategies
- **Argon2id** for password hashing
- **JWT access tokens** (15-minute lifetime) + **httpOnly refresh-token cookies**
- **express-rate-limit**, **helmet**, **cors**

### DevOps & Tooling

- **Git** + **GitHub** (public open-source repo)
- **Docker Compose** for local development (Postgres + backend + frontend)
- **GitHub Actions** CI: lint, type-check, test, build
- **Hosting:** TBD — see Hosting / Deployment section for cheap options

## Data Model

```prisma
model User {
  id            String   @id @default(uuid())
  email         String   @unique
  username      String   @unique
  passwordHash  String?  // null for OAuth-only users
  oauthProvider String?
  oauthId       String?
  role          Role     @default(USER)
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt
  builds        Build[]
  favorites     Favorite[]
  ratings       Rating[]

  @@index([email])
  @@index([username])
}

model Build {
  id          String     @id @default(uuid())
  userId      String
  name        String
  description String?
  visibility  Visibility @default(PRIVATE)
  type        BuildType  // WARFRAME | PRIMARY | SECONDARY | MELEE
  itemId      String     // uniqueName from warframe-items
  components  Json       // mods[], arcanes[], formaCount, polarities[], helminth?, riven?
  createdAt   DateTime   @default(now())
  updatedAt   DateTime   @updatedAt

  user        User       @relation(fields: [userId], references: [id], onDelete: Cascade)
  favorites   Favorite[]
  ratings     Rating[]

  @@index([visibility, type, itemId])
  @@index([visibility, createdAt])
  @@index([userId])
}

model Favorite {
  id        String   @id @default(uuid())
  userId    String
  buildId   String
  createdAt DateTime @default(now())

  user      User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  build     Build    @relation(fields: [buildId], references: [id], onDelete: Cascade)

  @@unique([userId, buildId])
  @@index([buildId])
}

model Rating {
  id        String   @id @default(uuid())
  userId    String
  buildId   String
  value     Int      // 1-5
  createdAt DateTime @default(now())

  user      User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  build     Build    @relation(fields: [buildId], references: [id], onDelete: Cascade)

  @@unique([userId, buildId])
  @@index([buildId])
}

model ItemCache {
  uniqueName String   @id
  category   String
  name       String
  data       Json
  imageUrl   String?
  updatedAt  DateTime @updatedAt

  @@index([category])
  @@index([name])
}

enum Role { USER ADMIN }
enum Visibility { PRIVATE UNLISTED PUBLIC }
enum BuildType { WARFRAME PRIMARY SECONDARY MELEE }
```

## Frontend Structure

```
src/
├── api/                 # Axios instance + API methods
├── assets/              # Static images, Bulma SCSS overrides
├── components/
│   ├── common/          # Navbar, Footer, Pagination, Loading, ErrorMessage
│   ├── build/
│   │   ├── BuildCard.vue
│   │   ├── BuildEditor.vue
│   │   ├── BuildDetail.vue
│   │   ├── ModSelector.vue
│   │   ├── ArcaneSelector.vue
│   │   ├── EmbedCard.vue
│   │   └── FarmInfoPanel.vue
│   └── item/
│       ├── ItemSearch.vue
│       └── ItemIcon.vue
├── composables/         # useAuth, useBuild, useItemSearch, useFarmInfo
├── router/
│   └── index.ts         # routes + auth guards
├── stores/
│   ├── authStore.ts
│   ├── buildStore.ts
│   └── itemStore.ts
├── types/               # TypeScript interfaces
├── utils/               # formatters, slug helpers, validation
└── views/
    ├── HomeView.vue
    ├── LoginView.vue
    ├── RegisterView.vue
    ├── BuildCreateView.vue
    ├── BuildEditView.vue
    ├── BuildDetailView.vue
    ├── BuildFeedView.vue
    ├── EmbedView.vue
    └── ProfileView.vue
```

### Key Routes

- `/` — landing + featured public builds
- `/builds` — public build feed with filters and search
- `/builds/new` — create a new build
- `/builds/:id` — build detail page
- `/builds/:id/edit` — edit build (owner only)
- `/users/:username` — public profile
- `/embed/:id` — lightweight embeddable build card
- `/login`, `/register`

## Backend API Design

### Authentication

- `POST /auth/register` — email/password registration
- `POST /auth/login` — email/password login → access token + refresh cookie
- `POST /auth/refresh` — refresh cookie → new access token
- `POST /auth/logout` — clears refresh cookie
- `GET /auth/me` — current authenticated user
- `GET /auth/oauth/:provider` + `GET /auth/oauth/:provider/callback` — Google/Discord OAuth

### Builds

- `GET /builds` — public feed (pagination, filters: type, itemId, author, sort)
- `POST /builds` — create build
- `GET /builds/:id` — get a single build (visibility respected)
- `PATCH /builds/:id` — update build (owner/admin only)
- `DELETE /builds/:id` — delete build (owner/admin only)
- `POST /builds/:id/clone` — duplicate to current user's drafts

### Social

- `POST /builds/:id/favorite` / `DELETE /builds/:id/favorite`
- `POST /builds/:id/rate` — rate 1-5
- `GET /users/:username/builds` — public builds by user

### Game Data

- `GET /items?category=&search=` — cached item list
- `GET /items/:uniqueName` — single item details
- `GET /drops/:uniqueName` — drop locations for an item
- `GET /market/prices/:uniqueName` — optional Warframe.Market prices for tradeable items

### Embed

- `GET /embed/:id` — minimal HTML/JSON card for iframe or direct link sharing

## Security & Policies

### Authentication

- **Argon2id** for password hashing.
- Short-lived **JWT access tokens** (15 minutes) kept in memory.
- **httpOnly, Secure, SameSite=Strict refresh cookies** (7–30 days).
- Email verification deferred to post-MVP; OAuth accounts linked by verified email.

### Authorization

- Users can only edit/delete their own builds.
- Admin role can remove public builds that violate policies.
- Visibility rules enforced server-side, not just in the UI.

### API Hardening

- **Helmet** for security headers and CSP.
- **CORS** restricted to the frontend origin(s).
- **express-rate-limit**: stricter on auth routes (e.g., 5 attempts per 15 minutes), general limit 100 requests per minute.
- **Zod** validates every request body and query string.
- **Prisma** ORM prevents SQL injection.
- Sanitize any user-generated HTML/markdown to prevent XSS.
- Do not log PII or tokens.

### Data Privacy

- Provide **data export** endpoint (`GET /me/export`).
- Provide **account deletion** endpoint (`DELETE /me`).
- Clear Privacy Policy and Cookie notice.
- Password reset via secure token email.

### Content & Legal

- **Terms of Service:** user grants a license to display builds, no abuse, no automated scraping, right to remove content.
- **Fan content disclaimer:** not affiliated with Digital Extremes; builds are player-created theorycrafting.
- **Asset policy:** do not host copyrighted Warframe art. Use WFCD/wiki image URLs or item names only.
- **Open source license:** MIT.

## Build & Farm Info Logic

- Build configuration is stored as **JSON** in `Build.components` to keep the MVP flexible.
- Mod/arcane slots are validated against item capacity, polarities, and mod compatibility both client-side and server-side.
- **Warframe stats:** always show stats at **max level**.
- **Weapon stats:** show a placeholder box with a message such as `Weapon stat calculation coming soon`.
- **Farm info:** for each mod, arcane, or resource in a build, query `warframe-drop-data` to display:
  - Mission and rotation drop chances
  - Enemy drop tables
  - Relic contents
  - Tradeable status
- Optional: fetch current average prices from Warframe.Market for tradeable items.

## Development Roadmap

| Phase | Goal | Deliverable |
|-------|------|-------------|
| 0 | Project setup & data sync | Repo, Docker Compose, Prisma schema, item cache sync script |
| 1 | Authentication | Register/login/OAuth, protected routes |
| 2 | Build CRUD | Create/edit/delete Warframe and weapon builds |
| 3 | Feed & search | Public builds, filters, search, pagination |
| 4 | Social features | Favorites, ratings, user profiles |
| 5 | Sharing | Unlisted links, embeddable cards |
| 6 | Farm info | Drop locations + optional market prices |
| 7 | Polish & deploy | Tests, CI/CD, docs, production deployment |

## Hosting / Deployment

Decision pending. Primary goal: **cheap and simple** for a solo open-source side project.

### Recommended Cheap Options

| Option | Pros | Cons | Est. Cost |
|--------|------|------|-----------|
| **Render** free tier | Free web service + free PostgreSQL | Sleeps after inactivity, limited DB size | Free |
| **Fly.io** free tier | Small free VM, generous egress | Free Postgres limited to 3GB storage; learning curve | Free |
| **Hetzner Cloud** (CX11/CPX11) | Very cheap, reliable, no sleep | Manual setup; separate DB or self-hosted Postgres | ~€5/month VM |
| **DigitalOcean Droplet** | Cheap, predictable, managed DB available | Managed DB adds cost | ~$6–12/month |
| **Supabase free tier** | Free Postgres + auth + storage | BaaS; less control over Express backend | Free |

### Suggested Deployment Architecture

- Frontend: **Cloudflare Pages**, **Netlify**, or **Vercel** free tier.
- Backend: **Render** or **Fly.io** free tier (or a small Hetzner VPS).
- Database: managed Postgres from the same platform, or a small VPS running Postgres + app.

## License & Legal

- **License:** MIT
- **Code of Conduct:** add `CODE_OF_CONDUCT.md`
- **Contributing:** add `CONTRIBUTING.md`
- **Disclaimer:** app is an unofficial fan project, not affiliated with Digital Extremes or Warframe.
- **Asset policy:** use WFCD/wiki image URLs; do not store copyrighted game assets.
