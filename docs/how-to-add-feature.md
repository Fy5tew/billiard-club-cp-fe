# How To Add Feature

## Scope Of This Guide

This guide follows the existing patterns in the current codebase:

- routes in `src/routes.tsx`
- pages in `src/pages/*`
- shared UI in `src/components/*`
- API services in `src/api/services/*`
- query/mutation hooks in `src/api/hooks/*`
- auth/permission checks in `src/hooks/*`

## Step 1. Decide Where The Feature Belongs

### Add a new route-level screen

- Create a new folder in `src/pages/<feature-name>/`
- Add:
  - `<feature-name>.page.tsx`
  - `<feature-name>.styles.module.scss` if needed
  - `index.ts`

Copy nearby examples based on use case:

- CRUD form page: `src/pages/create-billiard-table/*`
- detail page: `src/pages/billiard-table/*`
- list page: `src/pages/users/*`

### Add a reusable UI block

- Create a new folder in `src/components/<component-name>/`
- Add:
  - `<component-name>.component.tsx`
  - `<component-name>.types.ts`
  - `<component-name>.styles.module.scss` if needed
  - `index.ts`

Copy nearby examples:

- form component: `src/components/billiard-table-form/*`
- data card: `src/components/booking-card/*`
- table wrapper: `src/components/users-table/*`

## Step 2. Define Route Access If The Feature Has A Page

1. Add the route constant to `src/constants/app-route.constants.ts`
2. Add the route entry to `src/routes.tsx`
3. Put the route inside the correct `PrivateLayout` branch:
   - `guestOnly`
   - `allowGuest`
   - `allowedRole`

Use existing route groups as the template.

## Step 3. Create Or Reuse API Types

1. Check `src/api/types/*` for an existing DTO
2. If missing, add the type to the correct domain file:
   - `users.types.ts`
   - `booking.types.ts`
   - `billiard-tables.types.ts`
   - `auth.types.ts`
3. Reuse these DTOs in services, hooks, and components

## Step 4. Add Or Extend Service Methods

1. Add endpoint paths to `src/api/constants/api-path.constants.ts` if needed
2. Add a method to the correct service:
   - `AuthService`
   - `UsersService`
   - `BilliardTablesService`
   - `BookingsService`
3. Keep request code in the service, not in the page/component

Examples:

- `src/api/services/users.service.ts`
- `src/api/services/bookings.service.ts`

## Step 5. Add Query Or Mutation Hooks

1. Create a `*.query.ts` or `*.mutation.ts` file in the matching domain folder under `src/api/hooks`
2. Access services through `useApi()`
3. Define a stable `queryKey`
4. Pass `abortSignal` from React Query into the service when querying
5. On mutation success, refetch or remove the query keys that become stale

Examples:

- query: `src/api/hooks/users/user-by-id.query.ts`
- mutation: `src/api/hooks/users/update-user-by-id.mutation.ts`
- mutation with broader invalidation: `src/api/hooks/bookings/create-booking.mutation.ts`

## Step 6. Build The UI Component

### For forms

Follow the existing form pattern:

1. Create `*.validation.ts` with a Zod schema
2. Use `useForm(...)` with `zodResolver(...)`
3. Wrap Ant Design fields with `Controller`
4. Keep validation messages inside `Form.Item`

Examples:

- `src/components/login-form/login-form.component.tsx`
- `src/components/billiard-table-form/billiard-table-form.component.tsx`

### For display components

1. Accept typed props
2. Keep domain formatting in utils/constants where possible
3. Make navigation a parent concern unless the component is already route-aware by design

Example:

- `src/components/booking-card/booking-card.component.tsx`

## Step 7. Compose The Page

The page should usually:

1. read params with `useParams` if needed
2. call query/mutation hooks
3. show `<Loader />` during pending state
4. render an error or fallback when needed
5. redirect to `AppRoute.NOT_FOUND` if entity data is missing and nearby pages do the same
6. navigate with `useNavigate`

Examples:

- `src/pages/edit-user/edit-user.page.tsx`
- `src/pages/billiard-table/billiard-table.page.tsx`

## Step 8. Integrate Permissions

If the feature is role-sensitive:

1. check whether existing permission hooks already cover it
2. if not, extend the matching permission hook in `src/hooks/*`
3. consume the permission booleans in the page/component

Examples:

- `src/hooks/current-user-users-permissions.hook.ts`
- `src/hooks/current-user-bookings-permissions.hook.ts`
- `src/hooks/current-user-billiard-tables-permissions.hook.ts`

## Step 9. Add Styles

1. Prefer Ant Design layout primitives first
2. Add `*.styles.module.scss` for repeated local classes
3. Use `theme.useToken()` if the component needs theme colors/tokens

Examples:

- `src/pages/home/user-view/user-view.component.tsx`
- `src/pages/billiard-table/billiard-table.page.tsx`

## Step 10. Verify The Feature

Run the existing commands:

```bash
npm run typecheck
npm run lint
```

Optional if needed:

```bash
npm run build
```

## Example Request Flow

User books a table:

1. `CreateBookingModal` selects the correct modal
   - `src/components/create-booking-modal/create-booking-modal.component.tsx`
2. modal validates form fields
   - `src/components/create-booking-modal/components/create-self-booking-modal/create-self-booking-modal.component.tsx`
3. modal calls `useCreateBooking()`
   - `src/api/hooks/bookings/create-booking.mutation.ts`
4. hook calls `BookingsService.createBooking(...)`
   - `src/api/services/bookings.service.ts`
5. mutation refetches bookings-related queries
6. UI closes modal and shows `notification.success(...)`

## DOs

- Do place route components in `src/pages`
- Do place reusable UI in `src/components`
- Do add DTOs and endpoint paths before writing hooks
- Do reuse `AppRoute`, `ApiPath`, utils, and permission hooks
- Do keep cache refresh logic inside mutation hooks

## DON'Ts

- Do not call Axios directly from page components
- Do not hardcode routes or endpoint URLs in UI files
- Do not store server entities in Zustand when React Query already manages them
- Do not bypass `PrivateLayout` for page access control
- Do not duplicate status/role mapping strings in every component
