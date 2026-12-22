# Coding Guidelines

## Language And Imports

- Use TypeScript for all application code under `src`
- Use the `@` alias for `src` imports
  - configured in `vite.config.ts`
  - typed in `tsconfig.app.json`
- Prefer `type` over `interface`
  - this matches the dominant pattern in the current codebase
  - examples:
    - `src/api/types/users.types.ts`
    - `src/store/auth/auth.types.ts`
    - `src/components/booking-card/booking-card.types.ts`

Examples:

- `import { useApi } from '@/api/contexts/api';`
- `import { AppRoute } from '@/constants/app-route.constants';`

## File Naming

- Page components: `*.page.tsx`
- Reusable components: `*.component.tsx`
- Hooks:
  - `*.hook.ts`
  - `*.query.ts`
  - `*.mutation.ts`
- Types: `*.types.ts`
- Constants: `*.constants.ts`
- Validation: `*.validation.ts`
- Utilities: `*.util.ts`
- Styles: `*.styles.module.scss`

## Encoding

- Preserve the existing file encoding when editing frontend files that contain Cyrillic text.
- Do not bulk-rewrite a file in a different encoding just to refactor logic or replace a small fragment.
- If a file contains Russian UI copy, prefer small targeted edits over full-file rewrites.

## Export Pattern

- Folder entrypoints commonly use `index.ts`
- Many pages/components are imported from the folder root rather than the concrete file

Examples:

- `src/pages/users/index.ts`
- `src/components/logo/index.ts`
- `src/layouts/app/index.ts`

## Component Style

- Components are usually declared as `FC`
- Props types are kept in sibling `*.types.ts` files
- Shared components accept callbacks and typed data instead of reading router state directly
- Keep JSX declarative:
  - declare event handlers, callbacks, and computed values before `return`
  - do not keep non-trivial calculations, mapping logic, or inline callback bodies directly in JSX
  - short prop passthroughs and simple value reads are fine

Examples:

- `src/components/booking-card/booking-card.component.tsx`
- `src/components/users-table/users-table.component.tsx`

## Hooks Style

- Query hooks:
  - define `queryKey`
  - call a service through `useApi()`, except for the [public version request](api-layer.md#public-version-request)
  - pass `abortSignal`
- Mutation hooks:
  - call service methods
  - update caches in `onSuccess`

Examples:

- `src/api/hooks/users/current-user.query.ts`
- `src/api/hooks/bookings/reject-booking-by-id.mutation.ts`

## Forms And Validation

- Use `react-hook-form` for controlled form state when the component follows the existing form pattern.
- Use `zodResolver` with a schema from `*.validation.ts`.
- Render inputs through `Controller` and Ant Design `Form.Item`.

Examples:

- `src/components/login-form/login-form.component.tsx`
- `src/components/edit-user-form/edit-user-form.component.tsx`
- `src/components/billiard-table-form/billiard-table-form.component.tsx`

## Async Code

- `await` is used inside handlers and mutations
- `void navigate(...)` is used when navigation promises are intentionally not awaited
- Query/mutation side effects are concentrated in hooks or page handlers

Examples:

- `src/pages/create-billiard-table/create-billiard-table.page.tsx`
- `src/pages/profile/profile.page.tsx`

## Permission Checks

- Reuse permission hooks instead of scattering role comparisons inline.

Files:

- `src/hooks/current-user-users-permissions.hook.ts`
- `src/hooks/current-user-bookings-permissions.hook.ts`
- `src/hooks/current-user-billiard-tables-permissions.hook.ts`

## Utilities And Constants

- Put label/color/status conversion logic in `src/utils`
- Put route names and reusable options/defaults in `src/constants` or local `*.constants.ts`

Examples:

- `src/utils/user-role-to-text.util.ts`
- `src/constants/app-route.constants.ts`
- `src/components/edit-user-form/edit-user-form.constants.ts`

## Linting Rules Worth Preserving

From `eslint.config.js`:

- `import/order` is enforced
- `@typescript-eslint/no-floating-promises` is a warning
- `@typescript-eslint/no-explicit-any` is turned off
- Prettier is integrated through ESLint

## DOs

- Follow the existing suffix-based file naming.
- Reuse DTO types from `src/api/types`.
- Centralize endpoint paths in `src/api/constants/api-path.constants.ts`.
- Add matching `index.ts` exports for new reusable modules.
- Keep route strings in `AppRoute`.
- Write component and page styles in `*.styles.module.scss`.
- Extract handlers, callbacks, memoized values, and repeated calculations from JSX before `return`.

## DON'Ts

- Do not hardcode route paths when `AppRoute` already exists.
- Do not place Axios calls directly in page components.
- Do not create a second global store for server data already handled by React Query.
- Do not duplicate role checks when permission hooks already cover them.
- Do not use inline styles for normal component/page styling when SCSS modules can express the same rule.
- Do not place non-trivial callbacks, `.map()` transformations with business logic, or conditional calculations directly inside JSX markup.

## Not Found In Codebase

- A formal architecture decision record process: NOT FOUND IN CODEBASE
- Pre-commit frontend test command in `package.json`: NOT FOUND IN CODEBASE
