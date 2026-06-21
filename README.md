# APP_NAME

Angular 19 starter template — production-ready scaffold with standalone components, signals, JWT auth, NgRx ComponentStore, Angular Material, SCSS design tokens, and full testing setup.

---

## Quick Start: Clone & Rename

1. Copy this folder and rename it to your project name.
2. Run a global search-and-replace on `APP_NAME` → your project name (case-sensitive):
   - `package.json` — `"name"` field
   - `angular.json` — all occurrences of `APP_NAME`
   - `src/index.html` — `<title>`
   - `src/app/layout/navbar/navbar.component.ts` — displayed title
   - `src/environments/environment.staging.ts` — API URL
   - `src/environments/environment.prod.ts` — API URL

3. Install dependencies:
   ```bash
   npm install
   ```

4. Initialize Husky:
   ```bash
   npm run prepare
   ```

5. Start the dev server:
   ```bash
   npm start
   ```

---

## Project Structure

```
src/
├── app/
│   ├── core/               # Singleton services, guards, interceptors, models
│   │   ├── auth/           # JWT auth: service, guards, interceptors, models
│   │   ├── interceptors/   # Error + loading HTTP interceptors
│   │   ├── services/       # ApiService, StorageService, LoadingService
│   │   ├── models/         # ApiResponse<T>, PaginatedResult<T>, AppError
│   │   └── constants/      # API endpoints, app-wide constants
│   ├── shared/             # Reusable UI: components, directives, pipes, validators
│   ├── features/           # Lazy-loaded feature areas (auth, dashboard, …)
│   ├── layout/             # Shell: MainLayout, Navbar, Sidebar
│   ├── app.component.ts    # Root component (theme bootstrap)
│   ├── app.config.ts       # provideRouter, provideHttpClient, interceptors
│   └── app.routes.ts       # Root lazy routes
├── styles/                 # Global SCSS: tokens, mixins, reset, typography
├── environments/           # dev / staging / prod environment files
├── assets/                 # Static icons and images
├── cypress/                # E2E tests
└── tests/                  # Jest setup
```

---

## NPM Scripts

| Script | Description |
|---|---|
| `npm start` | Dev server on `localhost:4200` |
| `npm run start:staging` | Dev server with staging config |
| `npm run build` | Production build |
| `npm run build:staging` | Staging build |
| `npm test` | Jest unit tests with coverage |
| `npm run test:watch` | Jest in watch mode |
| `npm run test:e2e` | Cypress headless E2E |
| `npm run test:e2e:open` | Cypress interactive mode |
| `npm run lint` | ESLint |
| `npm run lint:fix` | ESLint with auto-fix |
| `npm run format` | Prettier format all source files |

---

## Environment Setup

Set your API base URL in each environment file:

```ts
// src/environments/environment.ts  (development)
export const environment = {
  production: false,
  apiUrl: 'http://localhost:3000/api',
};
```

The `ApiService` automatically prepends `environment.apiUrl` to every request.

---

## Adding a New Feature Module

1. Create the folder: `src/app/features/my-feature/`

2. Add a routes file:
   ```ts
   // src/app/features/my-feature/my-feature.routes.ts
   import { Routes } from '@angular/router';

   export const myFeatureRoutes: Routes = [
     {
       path: '',
       loadComponent: () => import('./my-feature.component').then(m => m.MyFeatureComponent),
     },
   ];
   ```

3. Register the route in `src/app/app.routes.ts`:
   ```ts
   {
     path: 'my-feature',
     canMatch: [authGuard],
     loadChildren: () => import('@features/my-feature/my-feature.routes').then(m => m.myFeatureRoutes),
   }
   ```

4. Add a sidebar link in `src/app/layout/sidebar/sidebar.component.ts`.

5. If the feature needs its own state, create a `my-feature.store.ts` using `ComponentStore` — see `dashboard.store.ts` as the reference implementation.

---

## Adding a New Shared Component

1. Create the folder: `src/app/shared/components/my-component/`

2. Create the component file:
   ```ts
   // my-component.component.ts
   import { Component, input, output } from '@angular/core';

   @Component({
     selector: 'app-my-component',
     standalone: true,
     imports: [],
     template: `...`,
   })
   export class MyComponentComponent {
     readonly value = input<string>('');
     readonly changed = output<string>();
   }
   ```

3. Import it directly in any standalone component that uses it — no barrel exports needed.

---

## Auth & Role-Based Access

The `AuthService` exposes:
- `isAuthenticated` — computed signal
- `currentUser` — readonly signal
- `hasRole(role)` / `hasAnyRole(roles[])` — role checks
- `login(credentials)` / `logout()`

Protect routes with `authGuard` (CanMatchFn). For role-restricted routes use `roleGuard(['admin'])`.

Hide UI elements by role using the `*appHasRole` structural directive:
```html
<button *appHasRole="'admin'">Admin Panel</button>
<button *appHasRole="['admin', 'manager']">Manage</button>
```

---

## Dark / Light Mode

Theme is applied via `data-theme` attribute on `<html>`. Toggle programmatically:

```ts
document.documentElement.setAttribute('data-theme', 'dark'); // or 'light'
localStorage.setItem('app_theme', 'dark');
```

The `NavbarComponent` includes a ready-made toggle button. The theme persists across refreshes via `localStorage`.
