# Error Handling

## Main Error-Handling Layers

1. Axios interceptor layer
2. React Query retry layer
3. Page/component UI fallbacks
4. Confirmation and notification UI for user actions

## Auth And Transport Errors

- File: `src/config/axios-instance.config.ts`
- Behavior:
  - adds bearer token to requests when available
  - intercepts `401 Unauthorized`
  - skips refresh flow for login, refresh, and activation routes
  - attempts token refresh once
  - queues concurrent requests during refresh
  - resets auth store if refresh fails

This is the main centralized recovery mechanism in the app.

## Query Retry Behavior

- File: `src/config/query-client.config.ts`
- Retries are disabled for:
  - `400`
  - `401`
  - `404`
- Other errors retry up to the configured limit from env.

## UI Loading And Error States

### Loader pattern

- Loading screens commonly return `<Loader />`
- Examples:
  - `src/pages/profile/profile.page.tsx`
  - `src/pages/edit-user/edit-user.page.tsx`
  - `src/layouts/private/private.layout.tsx`

### Skeleton pattern

- When the page layout is already known and only the content is pending, prefer skeleton placeholders over a generic loader.
- Reuse the shared skeletons from `src/components/content-skeletons/content-skeletons.component.tsx` where possible.
- This is the default expectation for content-heavy screens that can keep their structure visible during loading.
- Examples of shared skeleton entry points:
  - `CardGridSkeleton`
  - `DetailPanelSkeleton`
  - `NewsDetailSkeleton`
  - `RowsSkeleton`
  - `StatisticsDashboardSkeleton`

### When To Use Which

- Use `<Loader />` for app-level, route-guard, or blocking states where the whole screen is still unresolved.
- Use skeletons for page/content loading states where we already know the final layout and can show a stable visual structure while data is loading.

### Simple fallback text

- Some pages return a simple heading on error:
  - `src/pages/users/users.page.tsx`
  - `src/pages/edit-billiard-table/edit-billiard-table.page.tsx`
  - `src/pages/edit-profile/edit-profile.page.tsx`

### Richer error UI

- `src/pages/bookings/bookings.page.tsx`
  - renders a centered Ant Design `Typography.Title` error state

## Request Error Feedback In Mutations

### Notifications

- Booking creation modals catch request failures and show notifications:
  - `src/components/create-booking-modal/components/create-self-booking-modal/create-self-booking-modal.component.tsx`
  - `src/components/create-booking-modal/components/create-user-booking-modal/create-user-booking-modal.component.tsx`

Pattern used:

- `notification.success(...)`
- `notification.error(...)`
- error description reads `error.response?.data?.message` when available

### Message API

- `src/pages/booking/booking.page.tsx`
  - uses `message.success(...)`
  - uses `message.error(...)`
  - example: fake payment flow

## Confirmation Before Destructive Actions

- Destructive or irreversible actions commonly use `Modal.confirm(...)`

Examples:

- delete table:
  - `src/pages/billiard-table/billiard-table.page.tsx`
- delete profile:
  - `src/pages/profile/profile.page.tsx`
- cancel/reject/confirm/pay booking:
  - `src/pages/booking/booking.page.tsx`
- delete user:
  - `src/pages/user/user.page.tsx`

## Missing Entity Handling

- When required data is missing after loading, pages often redirect to `AppRoute.NOT_FOUND`

Examples:

- `src/pages/edit-user/edit-user.page.tsx`
- `src/pages/edit-billiard-table/edit-billiard-table.page.tsx`
- `src/pages/billiard-table/billiard-table.page.tsx`
- `src/pages/booking/booking.page.tsx`

## Silent Catch Blocks

Some pages swallow errors after mutation attempts:

- `src/pages/edit-user/edit-user.page.tsx`
- `src/pages/edit-profile/edit-profile.page.tsx`

This is an observed pattern, not a recommended best practice.

## Guidance For New Code

- Reuse the existing Axios + React Query error pipeline.
- Show user-facing feedback for mutation failures when the action is interactive.
- Use `Modal.confirm(...)` for destructive actions.
- Redirect to `AppRoute.NOT_FOUND` when a route entity is absent and that is consistent with neighboring pages.

## Not Found In Codebase

- Global React error boundary UI: NOT FOUND IN CODEBASE
- Shared error page component reused by all screens: NOT FOUND IN CODEBASE
- Centralized toast/error service abstraction: NOT FOUND IN CODEBASE
