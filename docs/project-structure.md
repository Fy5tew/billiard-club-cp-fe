# Project Structure

## Top Level

- `src/`
  - main application code
- `public/`
  - static assets served by Vite
- `dist/`
  - build output
- `package.json`
  - scripts and dependencies
- `vite.config.ts`
  - Vite config and `@` alias
- `tsconfig.app.json`
  - frontend TypeScript config
- `eslint.config.js`
  - lint rules

## `src` Structure

- `src/api`
  - API context, hooks, services, types, and API path constants
- `src/assets`
  - static assets used by the frontend
- `src/components`
  - reusable UI components
- `src/config`
  - environment, query client, Axios, Day.js setup
- `src/constants`
  - app-wide route/theme/content constants
- `src/hooks`
  - cross-feature hooks, mainly permission and logout helpers
- `src/layouts`
  - route shell and access-control layouts
- `src/pages`
  - route-level screens
- `src/store`
  - Zustand store slices
- `src/types`
  - shared utility types
- `src/utils`
  - display and domain utility functions

## `src/api`

### Contexts

- `src/api/contexts/http-client`
  - provides a shared `HttpClient` instance
- `src/api/contexts/api`
  - provides service class instances through React context

### Services

- `auth.service.ts`
- `users.service.ts`
- `billiard-tables.service.ts`
- `bookings.service.ts`
- `http-client.service.ts`
- `base.service.ts`

These files contain request logic only. UI code is not mixed into services.

### Hooks

- Domain folders:
  - `auth`
  - `users`
  - `billiard_tables`
  - `bookings`
- Hook naming:
  - `*.query.ts` for `useQuery`
  - `*.mutation.ts` for `useMutation`

Examples:

- `src/api/hooks/users/current-user.query.ts`
- `src/api/hooks/bookings/create-booking.mutation.ts`
- `src/api/hooks/billiard_tables/billiard-table-by-id.query.ts`

### Types

- Request and response DTOs are defined here.
- Examples:
  - `src/api/types/users.types.ts`
  - `src/api/types/booking.types.ts`
  - `src/api/types/billiard-tables.types.ts`

## `src/components`

- Most component folders contain:
  - `*.component.tsx`
  - `*.types.ts`
  - `*.styles.module.scss`
  - optional `*.validation.ts`
  - optional `*.constants.ts`
  - `index.ts`

Examples:

- `src/components/login-form/*`
- `src/components/edit-user-form/*`
- `src/components/billiard-table-form/*`

Some components also contain nested subcomponents when the feature is still UI-focused:

- `src/components/create-booking-modal/components/*`

## `src/pages`

- Each route page lives in its own folder.
- Common files:
  - `*.page.tsx`
  - `*.styles.module.scss`
  - `index.ts`

Examples:

- `src/pages/login/login.page.tsx`
- `src/pages/users/users.page.tsx`
- `src/pages/edit-billiard-table/edit-billiard-table.page.tsx`

The `home` page contains nested role-based views:

- `src/pages/home/admin-view/admin-view.component.tsx`
- `src/pages/home/user-view/user-view.component.tsx`

## `src/layouts`

- `src/layouts/root`
  - top-level wrapper and trailing slash normalization
- `src/layouts/app`
  - header, sidebar, and content shell
- `src/layouts/private`
  - route authorization logic

## `src/store`

- Only one store slice is present:
  - `src/store/auth/*`
- Files are split by role:
  - `auth.store.ts`
  - `auth.slice.ts`
  - `auth.selectors.ts`
  - `auth.types.ts`
  - `auth.constants.ts`

## Constants, Hooks, Utils

- `src/constants`
  - route names, theme, domain defaults
- `src/hooks`
  - app-level hooks such as `useAppLogout`
  - role/permission hooks
- `src/utils`
  - display mappers and domain checks like:
    - `booking-status-to-text.util.ts`
    - `user-role-to-color.util.ts`
    - `is-outdated-booking.util.ts`

## Naming Rules Observed

- Page components: `*.page.tsx`
- Reusable components: `*.component.tsx`
- Hooks: `*.hook.ts`, `*.query.ts`, `*.mutation.ts`
- Styles: `*.styles.module.scss`
- Validation schemas: `*.validation.ts`
- Constants: `*.constants.ts`
- Types: `*.types.ts`
- Utilities: `*.util.ts` or `*.util.tsx`
- Re-export entrypoints: `index.ts`

## Example End-to-End File Placement

For user editing:

- Page: `src/pages/edit-user/edit-user.page.tsx`
- Form UI: `src/components/edit-user-form/edit-user-form.component.tsx`
- Query: `src/api/hooks/users/user-by-id.query.ts`
- Mutations:
  - `src/api/hooks/users/update-user-by-id.mutation.ts`
  - `src/api/hooks/users/update-user-photo-by-id.mutation.ts`
  - `src/api/hooks/users/delete-user-photo-by-id.mutation.ts`
- DTOs: `src/api/types/users.types.ts`

## Not Found In Codebase

- `src/features` or a dedicated feature-module root: NOT FOUND IN CODEBASE
- Co-located tests like `*.test.tsx` or `*.spec.tsx`: NOT FOUND IN CODEBASE
