import type { Dayjs } from 'dayjs';

export type BookingTimeRangeSelectorProps = {
  tableId?: string;
  hourlyPrice?: number;
};

export type BookingTimeRangeValue = [Dayjs, Dayjs | null] | null | undefined;

export type BookingSlotRange = {
  start: number;
  end: number;
};

export type BookingHourSlotGroup = {
  hourStartMinutes: number;
  slots: number[];
};

export type BookingSlotCellState = {
  hasBookedNextSlot: boolean;
  hasBookedPreviousSlot: boolean;
  hasSelectedNextSlot: boolean;
  hasSelectedPreviousSlot: boolean;
  isAvailable: boolean;
  isBooked: boolean;
  isBookedRangeEnd: boolean;
  isBookedRangeMiddle: boolean;
  isBookedRangeStart: boolean;
  isRangeEnd: boolean;
  isRangeMiddle: boolean;
  isRangeStart: boolean;
  isPast: boolean;
  isSelectionPreview: boolean;
  isSelected: boolean;
  isSelectionStart: boolean;
};

export type SelectedSlotVisualState = {
  hasSelectedNextSlot: boolean;
  hasSelectedPreviousSlot: boolean;
  isRangeEnd: boolean;
  isRangeMiddle: boolean;
  isRangeStart: boolean;
  isSelected: boolean;
  isSelectionPreview: boolean;
  isSelectionStart: boolean;
};

export type BookedSlotVisualState = {
  hasBookedNextSlot: boolean;
  hasBookedPreviousSlot: boolean;
  isBooked: boolean;
  isBookedRangeEnd: boolean;
  isBookedRangeMiddle: boolean;
  isBookedRangeStart: boolean;
};
