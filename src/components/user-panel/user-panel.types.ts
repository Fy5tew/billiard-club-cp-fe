import type { FullBookingResponseBody } from '@/api/types/booking.types';
import type { UserResponseBody } from '@/api/types/users.types';

export type UserPanelProps = {
  user?: UserResponseBody;
  title: string;
  bookingsTitle: string;
  bookingsByUser: FullBookingResponseBody[];
  canViewBookings: boolean;
  canEdit: boolean;
  canDelete: boolean;
  isLoading?: boolean;
  onEdit: () => void;
  onDelete: () => void;
};
