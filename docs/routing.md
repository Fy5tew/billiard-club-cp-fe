# Routing

## Router Technology

- Router library: `react-router`
- Router setup:
  - `BrowserRouter` in `src/App.tsx`
  - route tree in `src/routes.tsx`

## Route Constants

- All app paths are centralized in `src/constants/app-route.constants.ts`
- Examples:
  - `AppRoute.LOGIN`
  - `AppRoute.USERS`
  - `AppRoute.BILLIARD_TABLE`
  - `AppRoute.BOOKING`

Use the constants instead of hardcoding paths.

## Route Tree Structure

`src/routes.tsx` defines this nesting:

1. `RootLayout`
2. `AppLayout`
3. `PrivateLayout` variants for access rules
4. page component

Separate top-level routes:

- `AppRoute.LOGOUT`
- catch-all `*` -> `NotFoundPage`

## Access-Control Pattern

Access is enforced through `PrivateLayout`:

- `guestOnly`
  - for login/register/activation pages
- `allowGuest`
  - for public pages like home, tables, tournaments, and news
- `allowedRole`
  - for role-protected routes

Files:

- `src/layouts/private/private.layout.tsx`
- `src/layouts/private/private.utils.ts`

## Role Rules From Code

- `UserRole.User`
  - profile
  - edit profile
  - my bookings
  - booking details
- `UserRole.Manager`
  - bookings list
  - user details
  - edit table
  - create news
  - edit news
- `UserRole.Admin`
  - users list
  - edit user
  - create table

Reference:

- `src/routes.tsx`

## Navigation Patterns

- Imperative navigation:
  - `useNavigate()`
  - examples:
    - `src/pages/users/users.page.tsx`
    - `src/pages/create-billiard-table/create-billiard-table.page.tsx`
- Declarative links:
  - `Link`
  - examples:
    - `src/components/navbar/navbar.component.tsx`
    - `src/pages/login/login.page.tsx`

## Route Params

- Pages read params with `useParams()`
- Examples:
  - `src/pages/edit-user/edit-user.page.tsx`
  - `src/pages/billiard-table/billiard-table.page.tsx`
  - `src/pages/booking/booking.page.tsx`

## Redirect Patterns

- Unauthorized users are redirected by `PrivateLayout`.
- Missing entities usually redirect to `AppRoute.NOT_FOUND`.

Examples:

- `src/pages/edit-user/edit-user.page.tsx`
- `src/pages/edit-billiard-table/edit-billiard-table.page.tsx`
- `src/pages/billiard-table/billiard-table.page.tsx`

## Supporting Route Helpers

- `src/components/remove-trailing-slash/remove-trailing-slash.component.tsx`
  - normalizes trailing slashes at the root layout level

## Not Found In Codebase

- Nested route modules split across many route files: NOT FOUND IN CODEBASE
- Lazy-loaded routes with `React.lazy`: NOT FOUND IN CODEBASE
- Data routers / route loaders / actions: NOT FOUND IN CODEBASE
