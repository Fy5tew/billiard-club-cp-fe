# Styling

## Styling Technologies In Use

- Ant Design component library (`src/App.tsx`, `package.json`)
- SCSS modules for component/page-local styles
- Global CSS import for Ant Design reset
- Inline `style` and Ant Design `styles` props in many components

## Global Styling

- `src/root.styles.css`
  - imports `antd/dist/reset.css`
- `src/constants/theme.constants.ts`
  - configures the Ant Design theme
- `src/App.tsx`
  - applies the theme through `AntdConfigProvider`

## Local Styling Pattern

- Page and component folders usually have `*.styles.module.scss`
- The module is imported as `styles`
- Preferred approach for new code: use SCSS modules first

Examples:

- `src/pages/users/users.styles.module.scss`
- `src/pages/login/login.styles.module.scss`
- `src/components/user-panel/user-panel.styles.module.scss`
- `src/layouts/app/app.styles.module.scss`

## Inline Styling Pattern

Inline styles are used heavily for layout tuning and Ant Design overrides.

- This is present in the current codebase, but should not be the default choice for new code.
- Preferred rule for new code:
  - write component and page styles in `*.styles.module.scss`
  - avoid inline `style={{ ... }}` for normal spacing, sizing, display, color, and layout rules
  - keep inline styles only for truly dynamic values that cannot be represented cleanly through classes or Ant Design props

Examples:

- `src/pages/billiard-table/billiard-table.page.tsx`
- `src/pages/bookings/bookings.page.tsx`
- `src/pages/home/user-view/user-view.component.tsx`

## Theme Usage

- Ant Design `theme.useToken()` is used for runtime theme tokens.

Examples:

- `src/pages/billiard-table/billiard-table.page.tsx`
- `src/pages/home/admin-view/admin-view.component.tsx`
- `src/pages/home/user-view/user-view.component.tsx`
- `src/pages/booking/booking.page.tsx`

## Visual Building Blocks

- Layout primitives come mostly from Ant Design:
  - `Layout`
  - `Flex`
  - `Card`
  - `Space`
  - `List`
  - `Tabs`
- Icons come from `@ant-design/icons`

Examples:

- `src/layouts/app/app.layout.tsx`
- `src/pages/bookings/bookings.page.tsx`
- `src/components/booking-card/booking-card.component.tsx`

## Styling Conventions Observed

- Import order usually keeps styles last.
- SCSS modules are used for reusable class names and structural layout.
- One-off spacing, width, and display values are often kept inline in existing code.
- There is no evidence of Tailwind, styled-components, or CSS-in-JS libraries.

## Guidance For New UI

- Use `*.styles.module.scss` for new component and page styling.
- Avoid inline styles when the same result can be expressed through SCSS modules.
- Use Ant Design tokens and components before introducing custom primitives.
- Reuse existing page structure built around `Card`, `Flex`, `Space`, `List`, and `Typography`.
- Keep status colors in mapper utilities when the value is domain-specific.
  - Example: `src/utils/booking-status-to-color.util.ts`

## DOs

- Create `*.styles.module.scss` for new page and component styling.
- Keep reusable spacing, layout, and visual rules in SCSS modules.
- Use class names for stable UI states instead of toggling inline style objects.
- Use Ant Design props or theme tokens when they express the styling intent directly.

## DON'Ts

- Do not default to inline `style={{ ... }}` blocks for normal component styling.
- Do not spread large layout/style objects through JSX when a SCSS module would be clearer.
- Do not introduce CSS-in-JS or styled component patterns for local styling.

## Not Found In Codebase

- Tailwind CSS: NOT FOUND IN CODEBASE
- styled-components / emotion: NOT FOUND IN CODEBASE
- Shared design token file outside Ant Design theme config: NOT FOUND IN CODEBASE
