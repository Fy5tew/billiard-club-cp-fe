# Request Flow

## Booking Creation Flow

### Self-booking

1. User opens `CreateBookingModal`
   - `src/components/create-booking-modal/create-booking-modal.component.tsx`
2. Modal delegates to `CreateSelfBookingModal`
   - `src/components/create-booking-modal/components/create-self-booking-modal/create-self-booking-modal.component.tsx`
3. Date and time are collected through:
   - `BookingDateSelector`
   - `BookingTimeRangeSelector`
4. `BookingTimeRangeSelector` queries booked slots
   - `src/api/hooks/bookings/booked-slots-for-billiard-table.query.ts`
5. On submit, the modal calls `useCreateBooking`
   - `src/api/hooks/bookings/create-booking.mutation.ts`
6. Mutation calls `BookingsService.createBooking`
   - `src/api/services/bookings.service.ts`
7. Mutation refetches affected booking-related query keys
8. UI shows `notification.success(...)` and closes the modal

### Manual booking by staff

1. `CreateBookingModal` switches to `CreateUserBookingModal`
2. `BookingUserSelector` loads selectable users
   - `src/components/create-booking-modal/components/booking-user-selector/booking-user-selector.component.tsx`
3. Submit uses `useCreateBookingManual`
   - `src/api/hooks/bookings/create-booking-manual.mutation.ts`
4. Service call goes through `BookingsService.createBookingManual`

## Current User Resolution Flow

1. `AppLayout` and `PrivateLayout` call `useCurrentUser()`
   - `src/layouts/app/app.layout.tsx`
   - `src/layouts/private/private.layout.tsx`
2. `useCurrentUser()` depends on the persisted access token from Zustand
   - `src/api/hooks/users/current-user.query.ts`
3. `UsersService.getCurrentUser()` fetches `/users/current`
   - `src/api/services/users.service.ts`
4. Access decisions are made in `isAvailableRoute(...)`
   - `src/layouts/private/private.utils.ts`

## Token Refresh Flow

1. Axios request fails with `401`
2. Response interceptor in `src/config/axios-instance.config.ts` runs
3. It creates `AuthService` with a clean Axios instance
4. Calls `refresh()`
5. Stores the new access token in Zustand
6. Replays queued requests
7. On failure, resets auth state
