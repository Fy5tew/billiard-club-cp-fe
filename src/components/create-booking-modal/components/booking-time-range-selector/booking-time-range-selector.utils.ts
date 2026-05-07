import dayjs, { type Dayjs } from 'dayjs';

import type { BookedSlotResponseBody } from '@/api/types/booking.types';
import { PRICE_SYMBOL } from '@/constants/content.constants';

import {
  BOOKING_MAX_DURATION_MINUTES,
  BOOKING_MIN_DURATION_MINUTES,
  BOOKING_SLOTS_PER_HOUR,
  BOOKING_SLOT_STEP_MINUTES,
  BOOKING_WORK_END_MINUTES,
  BOOKING_WORK_START_HOUR,
  BOOKING_WORK_START_MINUTES,
} from './booking-time-range-selector.constants';
import styles from './booking-time-range-selector.styles.module.scss';
import type {
  BookedSlotVisualState,
  BookingHourSlotGroup,
  BookingSlotCellState,
  BookingSlotRange,
  BookingTimeRangeValue,
  SelectedSlotVisualState,
} from './booking-time-range-selector.types';

export const getBookingSlotMinutes = (): number[] => {
  const slotsCount =
    (BOOKING_WORK_END_MINUTES - BOOKING_WORK_START_MINUTES) /
    BOOKING_SLOT_STEP_MINUTES;

  return Array.from(
    { length: slotsCount },
    (_, index) =>
      BOOKING_WORK_START_MINUTES + index * BOOKING_SLOT_STEP_MINUTES,
  );
};

export const getBookingHourLabels = (): string[] => {
  return Array.from(
    {
      length:
        Math.ceil(BOOKING_WORK_END_MINUTES / 60) - BOOKING_WORK_START_HOUR,
    },
    (_, index) => `${BOOKING_WORK_START_HOUR + index}:00`,
  );
};

export const getBookingHourSlotGroups = (): BookingHourSlotGroup[] => {
  const slotMinutes = getBookingSlotMinutes();

  return Array.from(
    {
      length:
        Math.ceil(BOOKING_WORK_END_MINUTES / 60) - BOOKING_WORK_START_HOUR,
    },
    (_, index) => {
      const hourStartMinutes =
        BOOKING_WORK_START_MINUTES +
        index * BOOKING_SLOTS_PER_HOUR * BOOKING_SLOT_STEP_MINUTES;

      return {
        hourStartMinutes,
        slots: slotMinutes.filter(
          (slotStartMinutes) =>
            slotStartMinutes >= hourStartMinutes &&
            slotStartMinutes < hourStartMinutes + 60,
        ),
      };
    },
  );
};

export const getVisibleBookingHourSlotGroups = (
  selectedDate: Dayjs,
): BookingHourSlotGroup[] => {
  void selectedDate;

  return getBookingHourSlotGroups();
};

export const formatBookingSlotTime = (totalMinutes: number): string => {
  if (totalMinutes === BOOKING_WORK_END_MINUTES) {
    return '24:00';
  }

  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  return `${hours.toString().padStart(2, '0')}:${minutes
    .toString()
    .padStart(2, '0')}`;
};

export const formatBookingDuration = (durationMinutes: number): string => {
  const hours = Math.floor(durationMinutes / 60);
  const minutes = durationMinutes % 60;
  const parts: string[] = [];

  if (hours > 0) {
    parts.push(`${hours} ч`);
  }

  if (minutes > 0) {
    parts.push(`${minutes} мин`);
  }

  return parts.join(' ');
};

export const getBookingRangeSummary = (
  rangeValue: BookingTimeRangeValue,
  selectedDate?: Dayjs,
  hourlyPrice?: number,
): string => {
  if (!rangeValue?.[0]) {
    return 'Интервал не выбран';
  }

  const start = formatBookingSlotTime(
    getBookingTimeMinutes(rangeValue[0], selectedDate),
  );
  const end = rangeValue[1]
    ? formatBookingSlotTime(getBookingTimeMinutes(rangeValue[1], selectedDate))
    : null;

  if (!rangeValue[1] || !end) {
    return `Начало: ${start}`;
  }

  const duration = rangeValue[1].diff(rangeValue[0], 'minute');
  const durationHours = duration / 60;
  const totalCost = hourlyPrice
    ? Math.round(durationHours * hourlyPrice)
    : null;
  const costPart = totalCost ? `, ${totalCost} ${PRICE_SYMBOL}` : '';

  return `${start} - ${end} (${formatBookingDuration(duration)}${costPart})`;
};

export const getBookingSlotTooltipStatus = (
  isBooked: boolean,
  isPast: boolean,
  isAvailable: boolean,
): string => {
  if (isBooked) {
    return 'Занято';
  }

  if (isPast) {
    return 'Недоступно';
  }

  if (isAvailable) {
    return 'Доступно';
  }

  return 'Недоступно';
};

export const createBookingTime = (
  selectedDate: Dayjs,
  totalMinutes: number,
): Dayjs => {
  return dayjs(selectedDate)
    .startOf('day')
    .add(totalMinutes, 'minute')
    .second(0)
    .millisecond(0);
};

export const getBookingTimeMinutes = (
  value: Dayjs,
  selectedDate?: Dayjs,
): number => {
  if (selectedDate) {
    const dayStart = dayjs(selectedDate).startOf('day');

    return value.diff(dayStart, 'minute');
  }

  return value.hour() * 60 + value.minute();
};

export const getBookingDateTimeRange = (
  date: Dayjs,
  rangeValue: [Dayjs, Dayjs],
) => {
  const [startTime, endTime] = rangeValue;
  const startDate = dayjs(date)
    .add(getBookingTimeMinutes(startTime, date), 'minute')
    .second(0)
    .millisecond(0)
    .utc(true);
  const endDate = dayjs(date)
    .add(getBookingTimeMinutes(endTime, date), 'minute')
    .second(0)
    .millisecond(0)
    .utc(true);

  return {
    startTime: startDate.toISOString(),
    endTime: endDate.toISOString(),
  };
};

export const mapBookedSlotsToRanges = (
  bookedSlots: BookedSlotResponseBody[] = [],
  selectedDate?: Dayjs,
): BookingSlotRange[] => {
  return bookedSlots.map((slot) => ({
    start: getBookingTimeMinutes(dayjs.utc(slot.start), selectedDate),
    end: getBookingTimeMinutes(dayjs.utc(slot.end), selectedDate),
  }));
};

export const isBookingSlotInRange = (
  slotStartMinutes: number,
  slotEndMinutes: number,
  rangeStartMinutes: number,
  rangeEndMinutes: number,
): boolean => {
  return (
    slotStartMinutes >= rangeStartMinutes && slotEndMinutes <= rangeEndMinutes
  );
};

export const isBookingSlotInSameHour = (
  firstMinutes: number,
  secondMinutes: number,
): boolean => {
  return Math.floor(firstMinutes / 60) === Math.floor(secondMinutes / 60);
};

export const isBookingSlotPast = (
  selectedDate: Dayjs,
  slotStartMinutes: number,
): boolean => {
  const currentDate = dayjs().utc(true);
  const isCurrentDay = currentDate.isSame(selectedDate, 'day');

  return (
    isCurrentDay &&
    slotStartMinutes < currentDate.hour() * 60 + currentDate.minute()
  );
};

export const isBookingRangeAvailable = (
  rangeStartMinutes: number,
  rangeEndMinutes: number,
  selectedDate: Dayjs,
  bookedRanges: BookingSlotRange[],
  shouldCheckMinDuration = false,
): boolean => {
  if (
    rangeEndMinutes <= rangeStartMinutes ||
    (shouldCheckMinDuration &&
      rangeEndMinutes - rangeStartMinutes < BOOKING_MIN_DURATION_MINUTES) ||
    rangeEndMinutes - rangeStartMinutes > BOOKING_MAX_DURATION_MINUTES ||
    rangeStartMinutes < BOOKING_WORK_START_MINUTES ||
    rangeEndMinutes > BOOKING_WORK_END_MINUTES ||
    isBookingSlotPast(selectedDate, rangeStartMinutes)
  ) {
    return false;
  }

  return !bookedRanges.some(
    (range) => rangeStartMinutes < range.end && rangeEndMinutes > range.start,
  );
};

export const getBookingSlotCellClassName = ({
  hasBookedNextSlot,
  hasBookedPreviousSlot,
  hasSelectedNextSlot,
  hasSelectedPreviousSlot,
  isAvailable,
  isBooked,
  isBookedRangeEnd,
  isBookedRangeMiddle,
  isBookedRangeStart,
  isRangeEnd,
  isRangeMiddle,
  isRangeStart,
  isPast,
  isSelectionPreview,
  isSelected,
  isSelectionStart,
}: BookingSlotCellState): string => {
  const classNames = [styles.slot];

  if (isBooked) {
    classNames.push(styles.bookedSlot);

    if (isBookedRangeStart) {
      classNames.push(styles.bookedStartSlot);
    }

    if (isBookedRangeMiddle) {
      classNames.push(styles.bookedMiddleSlot);
    }

    if (isBookedRangeEnd) {
      classNames.push(styles.bookedEndSlot);
    }

    if (hasBookedPreviousSlot) {
      classNames.push(styles.bookedConnectedBeforeSlot);
    }

    if (hasBookedNextSlot) {
      classNames.push(styles.bookedConnectedAfterSlot);
    }
  } else if (isPast) {
    classNames.push(styles.pastSlot);
  } else if (isAvailable) {
    classNames.push(styles.availableSlot);
  }

  if (isSelected) {
    classNames.push(styles.selectedSlot);

    if (isRangeStart) {
      classNames.push(styles.selectedStartSlot);
    }

    if (isRangeMiddle) {
      classNames.push(styles.selectedMiddleSlot);
    }

    if (isRangeEnd) {
      classNames.push(styles.selectedEndSlot);
    }

    if (hasSelectedPreviousSlot) {
      classNames.push(styles.selectedConnectedBeforeSlot);
    }

    if (hasSelectedNextSlot) {
      classNames.push(styles.selectedConnectedAfterSlot);
    }
  } else if (isSelectionPreview) {
    classNames.push(styles.selectionPreviewSlot);
  }

  if (isSelectionStart) {
    classNames.push(styles.selectionStartSlot);
  }

  return classNames.join(' ');
};

export const getSelectedSlotVisualState = ({
  previewEndMinutes,
  selectedEndMinutes,
  selectedStartMinutes,
  slotEndMinutes,
  slotStartMinutes,
}: {
  previewEndMinutes: number | null;
  selectedEndMinutes: number | null;
  selectedStartMinutes: number | null;
  slotEndMinutes: number;
  slotStartMinutes: number;
}): SelectedSlotVisualState => {
  const isSelected =
    selectedStartMinutes !== null &&
    (selectedEndMinutes === null
      ? slotStartMinutes === selectedStartMinutes
      : slotStartMinutes >= selectedStartMinutes &&
        slotStartMinutes < selectedEndMinutes);
  const hasSelectedPreviousSlot =
    selectedStartMinutes !== null &&
    selectedEndMinutes !== null &&
    isBookingSlotInSameHour(
      slotStartMinutes,
      slotStartMinutes - BOOKING_SLOT_STEP_MINUTES,
    ) &&
    slotStartMinutes - BOOKING_SLOT_STEP_MINUTES >= selectedStartMinutes &&
    slotStartMinutes < selectedEndMinutes;
  const hasSelectedNextSlot =
    selectedStartMinutes !== null &&
    selectedEndMinutes !== null &&
    isBookingSlotInSameHour(slotStartMinutes, slotEndMinutes) &&
    slotEndMinutes < selectedEndMinutes;
  const isSelectionPreview =
    previewEndMinutes !== null &&
    selectedStartMinutes !== null &&
    slotStartMinutes >= selectedStartMinutes &&
    slotStartMinutes < previewEndMinutes;
  const isSelectionStart = slotStartMinutes === selectedStartMinutes;
  const isRangeStart =
    isSelected &&
    selectedEndMinutes !== null &&
    slotStartMinutes === selectedStartMinutes;
  const isRangeEnd =
    selectedEndMinutes !== null &&
    slotEndMinutes === selectedEndMinutes &&
    slotStartMinutes !== selectedStartMinutes;
  const isRangeMiddle =
    selectedStartMinutes !== null &&
    selectedEndMinutes !== null &&
    slotStartMinutes > selectedStartMinutes &&
    slotEndMinutes < selectedEndMinutes;

  return {
    hasSelectedNextSlot,
    hasSelectedPreviousSlot,
    isRangeEnd,
    isRangeMiddle,
    isRangeStart,
    isSelected,
    isSelectionPreview,
    isSelectionStart,
  };
};

export const getBookedSlotVisualState = ({
  bookedRange,
  slotEndMinutes,
  slotStartMinutes,
}: {
  bookedRange: BookingSlotRange | undefined;
  slotEndMinutes: number;
  slotStartMinutes: number;
}): BookedSlotVisualState => {
  const isBooked = !!bookedRange;
  const hasBookedPreviousSlot =
    !!bookedRange &&
    isBookingSlotInSameHour(
      slotStartMinutes,
      slotStartMinutes - BOOKING_SLOT_STEP_MINUTES,
    ) &&
    slotStartMinutes - BOOKING_SLOT_STEP_MINUTES >= bookedRange.start;
  const hasBookedNextSlot =
    !!bookedRange &&
    isBookingSlotInSameHour(slotStartMinutes, slotEndMinutes) &&
    slotEndMinutes < bookedRange.end;
  const isBookedRangeStart =
    !!bookedRange && slotStartMinutes === bookedRange.start;
  const isBookedRangeEnd =
    !!bookedRange &&
    slotEndMinutes === bookedRange.end &&
    slotStartMinutes !== bookedRange.start;
  const isBookedRangeMiddle =
    !!bookedRange && !isBookedRangeStart && !isBookedRangeEnd;

  return {
    hasBookedNextSlot,
    hasBookedPreviousSlot,
    isBooked,
    isBookedRangeEnd,
    isBookedRangeMiddle,
    isBookedRangeStart,
  };
};
