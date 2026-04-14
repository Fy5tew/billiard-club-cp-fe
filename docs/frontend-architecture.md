# Frontend Architecture

## Stack

- Framework: React 19 with TypeScript (`package.json`, `src/main.tsx`)
- Build tool: Vite (`vite.config.ts`)
- Router: `react-router` with `BrowserRouter` (`src/App.tsx`, `src/routes.tsx`)
- UI library: Ant Design (`package.json`, `src/App.tsx`)
- Server state: TanStack Query (`src/App.tsx`, `src/config/query-client.config.ts`)
- Client state: Zustand (`src/store/auth/auth.store.ts`)
- Forms: `react-hook-form` + Zod (`src/components/login-form/login-form.component.tsx`, `src/components/login-form/login-form.validation.ts`)
- HTTP: Axios wrapped by a custom `HttpClient` (`src/config/axios-instance.config.ts`, `src/api/services/http-client.service.ts`)
- Styling: global CSS reset + SCSS modules + inline Ant Design style props (`src/root.styles.css`, `src/pages/users/users.styles.module.scss`)

## Bootstrap Flow

1. `src/main.tsx` imports `src/config/dayj.config.ts`, global styles from `src/root.styles.css`, and renders `<App />`.
2. `src/App.tsx` composes top-level providers in this order:
   - `AntdConfigProvider`
   - `AntdApp`
   - `HttpClientProvider`
   - `ApiProvider`
   - `QueryClientProvider`
   - `BrowserRouter`
3. `src/routes.tsx` renders the application route tree.

## Main Layers

### App shell

- `src/layouts/root/root.layout.tsx`
  - Wraps the app with `RemoveTrailingSlash`
  - Renders the top-level `Outlet`
- `src/layouts/app/app.layout.tsx`
  - Fetches the current user with `useCurrentUser()`
  - Shows `Header`
  - Shows `Navbar` only for logged-in users
  - Renders page content inside `Layout.Content`
- `src/layouts/private/private.layout.tsx`
  - Central route guard
  - Uses `useCurrentUser()` and `isAvailableRoute()` to allow, redirect, or block access

### Pages

- Route-level screens live under `src/pages/*`
- Examples:
  - `src/pages/users/users.page.tsx`
  - `src/pages/billiard-table/billiard-table.page.tsx`
  - `src/pages/create-billiard-table/create-billiard-table.page.tsx`
- Pages usually do orchestration:
  - read route params
  - call API hooks
  - handle navigation
  - pass props into reusable components

### Reusable UI

- Shared components live under `src/components/*`
- Examples:
  - `src/components/users-table/users-table.component.tsx`
  - `src/components/booking-card/booking-card.component.tsx`
  - `src/components/billiard-table-form/billiard-table-form.component.tsx`
  - `src/components/create-booking-modal/create-booking-modal.component.tsx`

### API layer

- Service classes live in `src/api/services/*`
- React Query wrappers live in `src/api/hooks/*`
- Context-based service access is provided by:
  - `src/api/contexts/http-client/*`
  - `src/api/contexts/api/*`

### Local and global state

- Persisted client state is limited to auth token storage in `src/store/auth/*`
- Remote data is handled through React Query hooks in `src/api/hooks/*`
- Page/component local state uses React hooks such as `useState`
  - Example: `src/pages/bookings/bookings.page.tsx`
  - Example: `src/pages/booking/booking.page.tsx`

## Architectural Style Observed In Code

- Structure is mostly domain-oriented by top-level concern:
  - `pages`
  - `components`
  - `api`
  - `store`
  - `hooks`
  - `utils`
  - `constants`
- Data concerns are separated from UI:
  - services call HTTP
  - query/mutation hooks expose data operations to UI
  - pages/components render Ant Design UI and handle interaction
- Permissions are abstracted into custom hooks instead of being repeated inline:
  - `src/hooks/current-user-users-permissions.hook.ts`
  - `src/hooks/current-user-bookings-permissions.hook.ts`
  - `src/hooks/current-user-billiard-tables-permissions.hook.ts`

## Data Flow

Typical flow in this codebase:

1. UI event happens in a page or component.
2. A React Query hook is called.
3. The hook calls a service from `useApi()`.
4. The service uses `HttpClient`.
5. `HttpClient` delegates to Axios.
6. Response data goes back through the hook into the component tree.
7. Mutations refresh affected query keys with `queryClient.refetchQueries(...)` or remove cache entries.

Example:

- `src/components/create-booking-modal/components/create-self-booking-modal/create-self-booking-modal.component.tsx`
- `src/api/hooks/bookings/create-booking.mutation.ts`
- `src/api/services/bookings.service.ts`

## Component Hierarchy Examples

### Route shell

- `App`
- `BrowserRouter`
- `RootLayout`
- `AppLayout`
- `PrivateLayout`
- page component

### Users page

- `src/pages/users/users.page.tsx`
- `src/components/users-table/users-table.component.tsx`
- `src/components/users-table/users-table.columns.tsx`

### Booking creation

- `src/components/create-booking-modal/create-booking-modal.component.tsx`
- `src/components/create-booking-modal/components/create-self-booking-modal/create-self-booking-modal.component.tsx`
- `src/components/create-booking-modal/components/booking-date-selector/booking-date-selector.component.tsx`
- `src/components/create-booking-modal/components/booking-time-range-selector/booking-time-range-selector.component.tsx`

## Not Found In Codebase

- Redux, Vuex, MobX, GraphQL: NOT FOUND IN CODEBASE
- Next.js app router / file-system routing: NOT FOUND IN CODEBASE
- Dedicated feature folders combining page + api + components per feature: NOT FOUND IN CODEBASE
- Global error boundary component: NOT FOUND IN CODEBASE
- Automated test suite in the frontend repo root: NOT FOUND IN CODEBASE
