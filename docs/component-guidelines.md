# Component Guidelines

## Component Types Used In This Repo

### Page components

- Located in `src/pages/*/*.page.tsx`
- Responsibilities:
  - read route params with `useParams`
  - navigate with `useNavigate`
  - call query and mutation hooks
  - handle loading/error/empty states
  - compose shared components
- Prefer content-shaped skeleton states while data is loading when the final layout is already known.
  - Use the shared `src/components/content-skeletons/*` components where they fit.
  - Prefer these skeletons over a generic full-page loader when the user is already inside a concrete screen and we can preserve the page structure during loading.

Examples:

- `src/pages/users/users.page.tsx`
- `src/pages/edit-user/edit-user.page.tsx`
- `src/pages/billiard-table/billiard-table.page.tsx`

### Reusable UI components

- Located in `src/components/*`
- Usually receive data and callbacks through props
- Often avoid direct routing

Examples:

- `src/components/users-table/users-table.component.tsx`
- `src/components/booking-card/booking-card.component.tsx`
- `src/components/billiard-table-form/billiard-table-form.component.tsx`

## Observed Container vs Presentational Split

- A loose split exists.
- Container/orchestration logic is mostly in pages:
  - `src/pages/create-billiard-table/create-billiard-table.page.tsx`
  - `src/pages/edit-user/edit-user.page.tsx`
- Presentational or form-focused components live in `src/components`:
  - `src/components/billiard-table-form/billiard-table-form.component.tsx`
  - `src/components/edit-user-form/edit-user-form.component.tsx`
- Some shared components still fetch their own data when that behavior is central to the component:
  - `src/components/create-booking-modal/components/booking-user-selector/booking-user-selector.component.tsx`
  - `src/components/create-booking-modal/components/booking-time-range-selector/booking-time-range-selector.component.tsx`

## Typical Component Folder Shape

- `component-name.component.tsx`
- `component-name.types.ts`
- `component-name.styles.module.scss`
- optional `component-name.validation.ts`
- optional `component-name.constants.ts`
- `index.ts`

Examples:

- `src/components/login-form/*`
- `src/components/edit-user-form/*`

## Props Patterns

- Props types are commonly extracted into `*.types.ts`.
- Props and local structural typings are primarily declared with `type`, not `interface`.
- Components are typically declared as `FC<Props>`.
- Callback props use explicit names:
  - `onSubmit`
  - `onCancel`
  - `onDelete`
  - `onEdit`
  - `onClick`

Examples:

- `src/components/login-form/login-form.types.ts`
- `src/components/billiard-table-form/billiard-table-form.types.ts`
- `src/components/booking-card/booking-card.types.ts`

## Form Component Pattern

- Forms use:
  - `react-hook-form`
  - `Controller`
  - Ant Design `Form.Item`
  - Zod validation through `zodResolver`
- Validation is kept in separate schema files.

Examples:

- `src/components/login-form/login-form.component.tsx`
- `src/components/login-form/login-form.validation.ts`
- `src/components/billiard-table-form/billiard-table-form.component.tsx`
- `src/components/billiard-table-form/billiard-table-form.validation.ts`

## Reusability Rules Based On Existing Code

- Put route-specific orchestration in `src/pages`, not in shared components.
- Put repeated UI blocks in `src/components`.
- Extract display mapping logic into `src/utils` instead of keeping it inline.
  - Example: `src/utils/booking-status-to-text.util.ts`
- Extract static options/constants into `*.constants.ts`.
  - Example: `src/components/edit-user-form/edit-user-form.constants.ts`
- Prefer typed props over reading unrelated global state directly.
- Prepare handlers, callbacks, derived values, and render-ready collections before JSX.
- Keep JSX focused on structure and composition, not on calculations or business rules.

## Component Composition Examples

### Table page

- `src/pages/billiard-table/billiard-table.page.tsx`
- uses:
  - `BookingCard`
  - `CreateBookingModal`
  - `Loader`

### User page

- `src/pages/profile/profile.page.tsx`
- uses:
  - `UserPanel`
  - permissions hooks
  - delete profile mutation

### Booking modal

- `src/components/create-booking-modal/create-booking-modal.component.tsx`
- delegates to:
  - `CreateSelfBookingModal`
  - `CreateUserBookingModal`

## DOs

- Keep folder-local styles in `*.styles.module.scss`.
- Use SCSS modules for component styling and layout.
- Add `index.ts` when a component is intended to be imported as a module.
- Keep validation schemas next to the form component they serve.
- Use DTO types from `src/api/types/*` instead of redefining API shapes.
- Keep user interaction callbacks explicit in props.
- Extract event handlers and computed props above the returned JSX.
- Show skeleton loading states for content views where the eventual structure is known and can be represented safely.
- Reuse `src/components/content-skeletons/content-skeletons.component.tsx` before inventing ad hoc loading placeholders.

## DON'Ts

- Do not add API request code directly into service-agnostic utility files.
- Do not duplicate status/role text-color mapping in components.
- Do not invent a generic component abstraction if only one page uses it.
- Do not move route guarding into individual pages when `PrivateLayout` already handles access.
- Do not use inline styles for regular component styling when SCSS modules can express the same styling cleanly.
- Do not hide callback definitions, filtering/sorting/mapping logic, or complex ternaries inside JSX.
- Do not default to blank space or abrupt content popping for loading states when a skeleton can communicate the pending layout clearly.

## Not Found In Codebase

- Dedicated Storybook stories: NOT FOUND IN CODEBASE
- Separate `containers/` and `presentational/` directories: NOT FOUND IN CODEBASE
