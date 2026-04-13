# Copilot Instructions for Valstock

## Project Overview

Valstock is an Angular single-page application (SPA) that serves as a stock/inventory management interface. It is served in production via an Express.js server (`server.js`).

## Tech Stack

- **Framework**: Angular 21 (standalone components pattern, Angular Modules in use)
- **Language**: TypeScript 5.x
- **Styles**: SCSS (global styles in `src/styles/`)
- **Testing**: Karma + Jasmine (unit tests)
- **Server**: Express.js (`server.js`) for serving the built SPA
- **Node.js**: 20 LTS (use this version; the `engines` field in `package.json` is outdated)

## Repository Structure

```
src/
  app/
    components/   # Reusable UI components
    directives/   # Custom Angular directives
    guards/       # Route guards
    pages/        # Routed page components
    services/     # Angular services (data, auth, etc.)
    shared/       # Shared modules, pipes, utilities
  environments/   # environment.ts / environment.prod.ts
  styles/         # Global SCSS stylesheets
server.js         # Express server for production
```

## Common Commands

| Task | Command |
|---|---|
| Install dependencies | `npm ci` |
| Start dev server | `npm run start-dev` (runs `ng serve` on port 4200) |
| Build (dev) | `npm run build` |
| Build (prod) | `npm run build-prod` |
| Run unit tests | `npm test` |

## Coding Conventions

- Follow the [Angular Style Guide](https://angular.io/guide/styleguide).
- Use **single quotes** for strings in TypeScript and SCSS.
- Indent with **4 spaces** (enforced by `.editorconfig` and `.prettierrc`).
- Maximum line length is **140 characters** for TypeScript; **200 characters** for HTML templates.
- Use **trailing commas** (ES5 style) in TypeScript objects and arrays.
- New components/services/guards must be generated with the Angular CLI:
  ```bash
  ng generate component components/<name>
  ng generate service services/<name>
  ```
- Place page-level components under `src/app/pages/`.
- Place reusable UI components under `src/app/components/`.

## Testing

- Every new component should have a corresponding `.spec.ts` file generated alongside it.
- Run tests headlessly in CI:
  ```bash
  ng test --watch=false --browsers=ChromeHeadless
  ```

## Environment Variables

- Development config: `src/environments/environment.ts`
- Production config: `src/environments/environment.prod.ts`
- Do **not** commit secrets or real API keys to either environment file.

