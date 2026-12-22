# API Layer

## Overview

The API layer is split into four parts:

1. Axios instance and interceptors
2. `HttpClient` wrapper
3. Domain service classes
4. React Query hooks used by UI code

Key files:

- `src/config/axios-instance.config.ts`
- `src/api/services/http-client.service.ts`
- `src/api/services/*.service.ts`
- `src/api/hooks/**/*.{query,mutation}.ts`

## HTTP Client Setup

Set the browser-visible API address with `VITE_API_BASE_PATH`. Requests include credentials for the refresh cookie; see [local setup](setup-and-run.md#local-development) for the matching frontend origin and hostname requirements.

### Axios instance

- Defined in `src/config/axios-instance.config.ts`
- Created with `withCredentials: true`
- Request interceptor:
  - reads `accessToken` from Zustand
  - attaches `Authorization: Bearer <token>` when available
- Response interceptor:
  - ignores refresh logic for login, refresh, and activation endpoints
  - retries once after calling `AuthService.refresh()`
  - queues concurrent unauthorized requests while refresh is in progress
  - resets auth state if refresh fails

### Public version request

`useBackendVersion` calls `getBackendVersion` in `src/api/services/version.service.ts`. This public request uses Axios directly so a failed version check cannot trigger token refresh or sign the user out. It uses the configured API base URL and timeout, supports cancellation, and disables retries.

React Query treats the result as fresh for five minutes. After that, returning to the tab can trigger a new request. There is no polling.

## `HttpClient`

- File: `src/api/services/http-client.service.ts`
- Wraps Axios `get/post/put/patch/delete`
- Applies common config:
  - `baseURL`
  - `timeout`
  - `Content-Type`
  - `Cache-Control: no-cache`
  - `AbortSignal`
- Returns `response.data` directly

## Service Classes

Service classes keep endpoint details out of UI code.

### Auth

- `src/api/services/auth.service.ts`
- Methods:
  - `register`
  - `activate`
  - `login`
  - `refresh`
  - `logout`

### Users

- `src/api/services/users.service.ts`
- Covers:
  - current user profile
  - profile photo upload/delete
  - user by id
  - users list
  - simplified users list

### Tables

- `src/api/services/billiard-tables.service.ts`
- Covers:
  - create table
  - list tables
  - get by id
  - update by id
  - update status by id
  - delete by id

### Bookings

- `src/api/services/bookings.service.ts`
- Covers:
  - create booking
  - manual booking
  - free slots
  - my bookings
  - booking by id
  - bookings by user/table
  - status actions like cancel/confirm/reject/pay

### News

- `src/api/services/news.service.ts`
- Covers:
  - public news list
  - public news details
  - public tags
  - management list
  - management details
  - management tags
  - create and update
  - status transitions
  - cover upload/delete

## Endpoint Definitions

- API path constants are centralized in `src/api/constants/api-path.constants.ts`
- Dynamic path params are replaced inside services:
  - `ApiPath.USER_PROFILE.replace(':id', id)`
  - `ApiPath.TABLE.replace(':id', id)`
  - `ApiPath.MANAGE_NEWS_ITEM.replace(':id', id)`

## DTO and Types Handling

- Request and response types live in `src/api/types/*`
- Examples:
  - `src/api/types/auth.types.ts`
  - `src/api/types/users.types.ts`
  - `src/api/types/billiard-tables.types.ts`
  - `src/api/types/booking.types.ts`
- Components and pages reuse these DTOs rather than redefining payloads.
  - Example: `useCreateBilliardTable` accepts `CreateBilliardTableRequestBody`

## React Query Hook Pattern

### Query hooks

- Call `useApi()` to access service instances
- Provide a stable `queryKey`
- Pass `abortSignal` to services

Example:

- `src/api/hooks/users/current-user.query.ts`
- `src/api/hooks/billiard_tables/billiard-tables.query.ts`

### Mutation hooks

- Call a service method in `mutationFn`
- Manually refetch or remove affected cache keys in `onSuccess`

Example:

- `src/api/hooks/bookings/create-booking.mutation.ts`
- `src/api/hooks/users/update-user-by-id.mutation.ts`

## Request Examples

### Query example

- `useBookedSlotsForBilliardTable` in `src/api/hooks/bookings/booked-slots-for-billiard-table.query.ts`
- passes `id` and `params`
- key format: `['booked-slots', id, params.date]`

### Mutation example

- `useCreateBooking` in `src/api/hooks/bookings/create-booking.mutation.ts`
- refetches:
  - `['bookings']`
  - `['bookings', 'my']`
  - `['booked-slots', data.billiardTableId]`

## File Upload Pattern

- File uploads are handled in services using `FormData`.
- Examples:
  - `src/api/services/users.service.ts`
  - `src/api/services/news.service.ts`
- The service sets `contentType: 'multipart/form-data'`.

## Error Handling In Requests

- Query retry policy is defined in `src/config/query-client.config.ts`
- Token refresh is handled in `src/config/axios-instance.config.ts`
- UI-level request error feedback is handled in pages/components, not in services.
  - `notification.error(...)` in booking modal components
  - `message.error(...)` in `src/pages/booking/booking.page.tsx`
  - simple fallback text in several pages

## Not Found In Codebase

- OpenAPI code generation: NOT FOUND IN CODEBASE
- GraphQL client/schema layer: NOT FOUND IN CODEBASE
- Normalized entity cache outside React Query: NOT FOUND IN CODEBASE
