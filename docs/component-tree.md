# Component Tree

## Application Shell

- `src/main.tsx`
- `src/App.tsx`
- `src/routes.tsx`
- `src/layouts/root/root.layout.tsx`
- `src/layouts/app/app.layout.tsx`
- `src/layouts/private/private.layout.tsx`

## Shared Shell Components

- `src/components/remove-trailing-slash/remove-trailing-slash.component.tsx`
- `src/components/header/header.component.tsx`
- `src/components/navbar/navbar.component.tsx`
- `src/components/user-menu/user-menu.component.tsx`
- `src/components/logo/logo.component.tsx`
- `src/components/loader/loader.component.tsx`

## Home Page Branch

- `src/pages/home/home.page.tsx`
- manager/admin branch:
  - `src/pages/home/admin-view/admin-view.component.tsx`
  - `src/components/booking-card/booking-card.component.tsx`
- guest/user branch:
  - `src/pages/home/user-view/user-view.component.tsx`

## Users Branch

- `src/pages/users/users.page.tsx`
- `src/components/users-table/users-table.component.tsx`
- `src/components/users-table/users-table.columns.tsx`

## User Editing Branch

- `src/pages/edit-user/edit-user.page.tsx`
- `src/components/edit-user-form/edit-user-form.component.tsx`

## Tables Branch

- `src/pages/billiard-tables/billiard-tables.page.tsx`
- `src/components/billiard-table-card/billiard-table-card.component.tsx`

Detail branch:

- `src/pages/billiard-table/billiard-table.page.tsx`
- `src/components/booking-card/booking-card.component.tsx`
- `src/components/create-booking-modal/create-booking-modal.component.tsx`
- child modal branch:
  - `src/components/create-booking-modal/components/create-self-booking-modal/create-self-booking-modal.component.tsx`
  - `src/components/create-booking-modal/components/create-user-booking-modal/create-user-booking-modal.component.tsx`
  - `src/components/create-booking-modal/components/booking-date-selector/booking-date-selector.component.tsx`
  - `src/components/create-booking-modal/components/booking-time-range-selector/booking-time-range-selector.component.tsx`
  - `src/components/create-booking-modal/components/booking-user-selector/booking-user-selector.component.tsx`

## Profile Branch

- `src/pages/profile/profile.page.tsx`
- `src/components/user-panel/user-panel.component.tsx`
- `src/components/booking-card/booking-card.component.tsx`
