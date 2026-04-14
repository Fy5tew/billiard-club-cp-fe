# State Management

## State Libraries In Use

- Global client state: Zustand (`src/store/auth/auth.store.ts`)
- Server state and cache: TanStack Query (`src/config/query-client.config.ts`, `src/api/hooks/*`)
- Local transient UI state: React `useState`, form state, and Ant Design form instances

## Global State

### Auth store

- Location: `src/store/auth/*`
- Purpose: persist the access token
- Store creation:
  - `src/store/auth/auth.store.ts`
- Slice definition:
  - `src/store/auth/auth.slice.ts`
- Selectors:
  - `src/store/auth/auth.selectors.ts`

Current store fields and actions:

- `accessToken`
- `setAccessToken(token)`
- `resetAuth()`

Persistence details:

- `persist(...)` stores state under the `auth` key
- `partialize` keeps only `accessToken`
- `devtools(...)` is enabled

## Server State

- React Query is the main data source for users, tables, and bookings.
- Query hooks live in `src/api/hooks/*/*.query.ts`
- Mutation hooks live in `src/api/hooks/*/*.mutation.ts`

Examples:

- `src/api/hooks/users/current-user.query.ts`
- `src/api/hooks/billiard_tables/billiard-tables.query.ts`
- `src/api/hooks/bookings/bookings.query.ts`

## Query Client Defaults

- Config file: `src/config/query-client.config.ts`
- Observed defaults:
  - `staleTime` comes from `Config.API_REQUEST_STALE_TIME`
  - retries stop early for:
    - `400 Bad Request`
    - `401 Unauthorized`
    - `404 Not Found`
  - other failures retry up to `Config.API_REQUEST_RETRIES`

## How State Updates Happen

### Login flow

- `src/pages/login/login.page.tsx`
  - calls `useLogin()`
  - stores `accessToken` via `useAuthStore(selectSetAccessToken)`
- `src/api/hooks/auth/login.mutation.ts`
  - refetches `['users']`

### Logout flow

- `src/hooks/app-logout.hook.ts`
  - calls server logout mutation
  - resets auth store
  - clears the query cache with `queryClient.clear()`

### Mutation cache updates

- Cache updates are handled explicitly in mutation `onSuccess`.
- The project mainly uses:
  - `queryClient.refetchQueries(...)`
  - `queryClient.removeQueries(...)`

Examples:

- `src/api/hooks/bookings/create-booking.mutation.ts`
- `src/api/hooks/users/update-user-by-id.mutation.ts`
- `src/api/hooks/users/delete-user-by-id.mutation.ts`

## Local UI State

- Pages use local state for filters, modals, and temporary form-adjacent values.

Examples:

- `src/pages/bookings/bookings.page.tsx`
  - `selectedTab`
- `src/pages/booking/booking.page.tsx`
  - payment modal visibility
  - card form field values
- `src/pages/billiard-table/billiard-table.page.tsx`
  - booking modal visibility

## Side Effects

- Server side effects are handled through React Query mutations.
- Request cancellation uses `AbortSignal` passed from `queryFn`.
  - Example: `src/api/hooks/users/current-user.query.ts`
- Axios response interceptor handles token refresh and failed request replay.
  - `src/config/axios-instance.config.ts`

## Global vs Local Guidance From Existing Code

- Use Zustand only for cross-app auth state.
- Use React Query for remote resources and cache lifecycle.
- Use local component state for purely visual or interaction state.

## Not Found In Codebase

- Redux reducers/actions: NOT FOUND IN CODEBASE
- Zustand stores for domain entities beyond auth: NOT FOUND IN CODEBASE
- Optimistic updates in React Query mutations: NOT FOUND IN CODEBASE
