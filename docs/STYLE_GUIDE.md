# Style Guide

This guide keeps the Warframe Build Planner codebase consistent and contributor-friendly. It is intentionally lightweight because this is a solo project, but it provides a clear baseline for anyone who wants to join later.

## Philosophy

- Keep code simple and explicit.
- Prefer type safety over convenience.
- Follow Vue 3 best practices.
- Reuse patterns through small components and composables rather than copy-pasting markup.

## General Project Structure

- Separate frontend and backend code at the repository root.
- Group code by feature inside the frontend, not by technical layer.
- Keep backend code organized as `routes`, `controllers`, `services`, `schemas`, and `middleware`.

## Vue Components

- Use **Composition API** with `<script setup>`.
- Component file names are **kebab-case** (e.g. `build-card.vue`, `mod-selector.vue`).
- Imported component names and tag usage use **PascalCase** inside templates (e.g. `<BuildCard />`).
- Define props with `defineProps<Props>()` using a TypeScript interface.
- Define emits with `defineEmits<Emits>()`.
- Use `scoped` styles by default. Use a global stylesheet only for Bulma variables and truly global utilities.
- Wrap repeated Bulma patterns in small reusable components instead of duplicating markup.

## TypeScript

- Enable `strict` mode.
- Prefer `interface` over `type` for object shapes.
- Use `enum` for fixed values (e.g. `Visibility`, `BuildType`, `Role`).
- Provide explicit return types on public functions, composables, and API service handlers.
- Avoid `any`. Use `unknown` when a type cannot be narrowed immediately.
- Use ` satisfies ` or type assertions only when necessary, and comment why.

## Formatting

- Use **Prettier** and **ESLint** together.
- Single quotes in JavaScript and TypeScript.
- Two spaces indentation.
- Semicolons are enabled by default.
- Trailing commas in multiline objects and arrays.

## Styling and Bulma

- Override Bulma variables in a dedicated file (e.g. `src/styles/variables.scss`).
- Use Bulma utility classes for layout, spacing, typography, and colors.
- Create small wrapper components for repeated UI patterns.
- Avoid custom CSS unless Bulma cannot provide the required style.
- Follow the existing color palette once it is defined in the Bulma variables file.

## Backend Conventions

- Separate **routes**, **controllers**, and **services**.
- Route files use **kebab-case** (e.g. `build.routes.ts`, `auth.routes.ts`).
- Controller and service files use **camelCase** (e.g. `buildController.ts`, `buildService.ts`).
- Keep controllers thin. Business logic and database access live in services.
- Use a centralized custom error class (e.g. `ApiError`) to throw consistent HTTP errors.
- Validate request bodies and query strings with **Zod**.
- Put Zod schemas in a `schemas/` folder. Reuse schemas with the frontend when possible.
- Wrap async route handlers so errors are passed to Express error middleware.
- Prisma queries should only appear inside services, never in controllers or routes.

## API Design

- Use RESTful plural nouns: `GET /builds`, `POST /builds`, `GET /builds/:id`.
- Success responses use a consistent envelope:
  ```json
  {
    "data": { ... },
    "meta": { "page": 1, "limit": 20, "total": 100, "totalPages": 5 }
  }
  ```
- Error responses use a consistent shape:
  ```json
  {
    "error": {
      "code": "BUILD_NOT_FOUND",
      "message": "The requested build could not be found."
    }
  }
  ```
- Use correct HTTP status codes: `200`, `201`, `400`, `401`, `403`, `404`, `500`.
- Use offset/limit pagination for lists.

## Prisma and Database

- Model names are **PascalCase singular** (e.g. `Build`, `User`).
- Field names are **camelCase**.
- Enum names are **PascalCase** and values are **UPPER_SNAKE_CASE**.
- Write migrations through Prisma Migrate and commit them.
- Use relations and indexes for frequently queried fields.

## Git and Commits

- Use **Conventional Commits** for clear history:
  - `feat:` new feature
  - `fix:` bug fix
  - `docs:` documentation changes
  - `refactor:` code change that neither fixes a bug nor adds a feature
  - `test:` adding or correcting tests
  - `chore:` maintenance tasks
- Keep commit messages short and descriptive.
- Example: `feat: add public build feed with pagination`.
- Branch names use kebab-case with a prefix:
  - `feature/build-editor`
  - `fix/oauth-login-error`
  - `docs/api-style-guide`
- Rebase `main` before merging if the branch has fallen behind.

## Composables

- Prefix composables with `use` (e.g. `useAuth`, `useBuild`, `useItemSearch`).
- Keep composables focused on a single responsibility.
- Return read-only state and actions where appropriate.
- Document public composables with JSDoc comments.

## Environment Variables

- Frontend variables must start with `VITE_` so Vite exposes them to the browser.
- Backend variables use `UPPER_SNAKE_CASE` and are loaded via `dotenv`.
- Never commit secrets, API keys, or database credentials to the repository.
- Use `.env.example` files to show required variables.

## Comments and Documentation

- Write JSDoc comments for public composables, services, and utility functions.
- Prefer self-explanatory code over inline comments.
- If a piece of code is non-obvious, add a short comment explaining the *why*, not the *what*.

## License and Contribution

- The project is released under the MIT license.
- Follow this style guide in any contribution.
- When in doubt, match the style of the surrounding code.
