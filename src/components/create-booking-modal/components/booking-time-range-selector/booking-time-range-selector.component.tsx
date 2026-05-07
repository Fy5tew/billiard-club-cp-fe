import { InfoCircleOutlined } from '@ant-design/icons';
import { Form, Typography } from 'antd';
import dayjs from 'dayjs';
import type { FC } from 'react';
import { useEffect, useState } from 'react';

import { useBookedSlotsForBilliardTable } from '@/api/hooks/bookings/booked-slots-for-billiard-table.query';

import { BookingTimeRangeSelectorSummary } from './booking-time-range-selector-summary.component';
import {
  BOOKING_MAX_DURATION_HOURS,
  BOOKING_MAX_DURATION_MINUTES,
  BOOKING_MIN_DURATION_MINUTES,
  BOOKING_SLOT_STEP_MINUTES,
  BOOKING_WORK_END_MINUTES,
} from './booking-time-range-selector.constants';
import styles from './booking-time-range-selector.styles.module.scss';
import type {
  BookingTimeRangeSelectorProps,
  BookingTimeRangeValue,
} from './booking-time-range-selector.types';
import {
  createBookingTime,
  formatBookingSlotTime,
  getBookedSlotVisualState,
  getBookingRangeSummary,
  getBookingSlotCellClassName,
  getBookingSlotTooltipStatus,
  getBookingTimeMinutes,
  getSelectedSlotVisualState,
  getVisibleBookingHourSlotGroups,
  isBookingRangeAvailable,
  isBookingSlotInRange,
  isBookingSlotPast,
  mapBookedSlotsToRanges,
} from './booking-time-range-selector.utils';
import { BookingTimeRangeSlotButton } from './booking-time-range-slot-button.component';
import type { CreateBookingForm } from '../../create-booking-modal.types';

const quarterLabels = [':00', ':15', ':30', ':45'];

const TimeRangeFormField: FC = () => {
  return null;
};

const renderLoadingMinuteRow = (quarterLabel: string, hourLabels: string[]) => {
  return (
    <div className={styles.minuteRow} key={quarterLabel}>
      <span className={styles.minuteLabel}>{quarterLabel}</span>
      <div className={styles.minuteSlots}>
        {hourLabels.map((hourLabel) => (
          <span
            className={styles.loadingSlot}
            key={`${hourLabel}-${quarterLabel}`}
          />
        ))}
      </div>
    </div>
  );
};

export const BookingTimeRangeSelector: FC<BookingTimeRangeSelectorProps> = ({
  tableId,
  hourlyPrice,
}) => {
  const form = Form.useFormInstance<CreateBookingForm>();
  const [hoveredEndMinutes, setHoveredEndMinutes] = useState<number | null>(
    null,
  );
  const selectedDate =
    Form.useWatch('date', form) ?? form.getFieldValue('date') ?? dayjs();
  const rawRangeValue = Form.useWatch(
    'timeRange',
    form,
  ) as BookingTimeRangeValue;
  const rawRangeEndMinutes = rawRangeValue?.[1]
    ? getBookingTimeMinutes(rawRangeValue[1], selectedDate)
    : null;
  const rangeValue =
    rawRangeValue?.[0] &&
    rawRangeValue[0].isSame(selectedDate, 'day') &&
    (!rawRangeValue[1] ||
      rawRangeValue[1].isSame(selectedDate, 'day') ||
      rawRangeEndMinutes === BOOKING_WORK_END_MINUTES)
      ? rawRangeValue
      : null;
  const {
    data: bookedSlots,
    isFetching: isSlotsFetching,
    isPending: isSlotsLoading,
  } = useBookedSlotsForBilliardTable(tableId, {
    date: selectedDate.toISOString(),
  });
  const bookedRanges = mapBookedSlotsToRanges(bookedSlots, selectedDate);
  const hourSlotGroups = getVisibleBookingHourSlotGroups(selectedDate);
  const hourLabels = hourSlotGroups.map(({ hourStartMinutes }) =>
    formatBookingSlotTime(hourStartMinutes),
  );
  const selectedStartMinutes = rangeValue?.[0]
    ? getBookingTimeMinutes(rangeValue[0], selectedDate)
    : null;
  const selectedEndMinutes = rangeValue?.[1]
    ? getBookingTimeMinutes(rangeValue[1], selectedDate)
    : null;
  const previewEndMinutes =
    selectedStartMinutes !== null &&
    selectedEndMinutes === null &&
    hoveredEndMinutes !== null &&
    hoveredEndMinutes > selectedStartMinutes &&
    isBookingRangeAvailable(
      selectedStartMinutes,
      hoveredEndMinutes,
      selectedDate,
      bookedRanges,
      true,
    )
      ? hoveredEndMinutes
      : null;
  const rangeSummary = getBookingRangeSummary(
    rangeValue,
    selectedDate,
    hourlyPrice,
  );

  useEffect(() => {
    setHoveredEndMinutes(null);

    if (rawRangeValue?.[0] && !rawRangeValue[0].isSame(selectedDate, 'day')) {
      form.setFieldValue('timeRange', null);
    }
  }, [form, rawRangeValue, selectedDate]);

  const setTimeRange = (startMinutes: number, endMinutes: number | null) => {
    form.setFieldValue('timeRange', [
      createBookingTime(selectedDate, startMinutes),
      endMinutes === null ? null : createBookingTime(selectedDate, endMinutes),
    ]);
  };

  const clearTimeRange = () => {
    setHoveredEndMinutes(null);
    form.setFieldValue('timeRange', null);
  };

  const handleSlotClick = (slotStartMinutes: number) => {
    const slotEndMinutes = slotStartMinutes + BOOKING_SLOT_STEP_MINUTES;
    const isAvailable = isBookingRangeAvailable(
      slotStartMinutes,
      slotEndMinutes,
      selectedDate,
      bookedRanges,
    );

    if (!isAvailable) {
      return;
    }

    if (
      selectedStartMinutes === slotStartMinutes &&
      selectedEndMinutes === slotEndMinutes
    ) {
      clearTimeRange();
      return;
    }

    if (
      selectedStartMinutes === slotStartMinutes &&
      selectedEndMinutes === null
    ) {
      clearTimeRange();
      return;
    }

    if (selectedStartMinutes === null || selectedEndMinutes !== null) {
      setHoveredEndMinutes(null);
      setTimeRange(slotStartMinutes, null);
      return;
    }

    if (slotStartMinutes < selectedStartMinutes) {
      setHoveredEndMinutes(null);
      setTimeRange(slotStartMinutes, null);
      return;
    }

    const isRangeAvailable = isBookingRangeAvailable(
      selectedStartMinutes,
      slotEndMinutes,
      selectedDate,
      bookedRanges,
      true,
    );

    if (!isRangeAvailable) {
      setHoveredEndMinutes(null);
      setTimeRange(slotStartMinutes, null);
      return;
    }

    setHoveredEndMinutes(null);
    setTimeRange(selectedStartMinutes, slotEndMinutes);
  };

  const validateTimeRange = async (
    _: unknown,
    value: BookingTimeRangeValue,
  ) => {
    if (!value?.[0] || !value[1]) {
      throw new Error('Выберите интервал');
    }

    const startMinutes = getBookingTimeMinutes(value[0], selectedDate);
    const endMinutes = getBookingTimeMinutes(value[1], selectedDate);

    if (endMinutes - startMinutes < BOOKING_MIN_DURATION_MINUTES) {
      throw new Error(
        `Минимальная длительность брони: ${BOOKING_MIN_DURATION_MINUTES} минут`,
      );
    }

    if (endMinutes - startMinutes > BOOKING_MAX_DURATION_MINUTES) {
      throw new Error(
        `Максимальная длительность брони: ${BOOKING_MAX_DURATION_HOURS} часов`,
      );
    }

    if (
      !isBookingRangeAvailable(
        startMinutes,
        endMinutes,
        selectedDate,
        bookedRanges,
        true,
      )
    ) {
      throw new Error('Выберите доступный интервал');
    }
  };

  const renderSlot = (slotStartMinutes: number) => {
    const slotEndMinutes = slotStartMinutes + BOOKING_SLOT_STEP_MINUTES;
    const bookedRange = bookedRanges.find((range) =>
      isBookingSlotInRange(
        slotStartMinutes,
        slotEndMinutes,
        range.start,
        range.end,
      ),
    );
    const isPast = isBookingSlotPast(selectedDate, slotStartMinutes);
    const isAvailable = isBookingRangeAvailable(
      slotStartMinutes,
      slotEndMinutes,
      selectedDate,
      bookedRanges,
    );
    const selectedSlotState = getSelectedSlotVisualState({
      previewEndMinutes,
      selectedEndMinutes,
      selectedStartMinutes,
      slotEndMinutes,
      slotStartMinutes,
    });
    const bookedSlotState = getBookedSlotVisualState({
      bookedRange,
      slotEndMinutes,
      slotStartMinutes,
    });
    const slotClassName = getBookingSlotCellClassName({
      isAvailable,
      isPast,
      ...bookedSlotState,
      ...selectedSlotState,
    });
    const tooltipStatus = getBookingSlotTooltipStatus(
      bookedSlotState.isBooked,
      isPast,
      isAvailable,
    );
    const slotLabel = `${formatBookingSlotTime(
      slotStartMinutes,
    )} - ${formatBookingSlotTime(slotEndMinutes)}`;

    return (
      <BookingTimeRangeSlotButton
        key={slotStartMinutes}
        ariaLabel={`${slotLabel}: ${tooltipStatus}`}
        className={slotClassName}
        disabled={!isAvailable}
        slotLabel={slotLabel}
        tooltipStatus={tooltipStatus}
        onMouseEnter={() => setHoveredEndMinutes(slotEndMinutes)}
        onClick={() => handleSlotClick(slotStartMinutes)}
      />
    );
  };

  const renderMinuteRow = (quarterLabel: string, quarterIndex: number) => {
    return (
      <div className={styles.minuteRow} key={quarterLabel}>
        <span className={styles.minuteLabel}>{quarterLabel}</span>
        <div className={styles.minuteSlots}>
          {hourSlotGroups.map(({ hourStartMinutes, slots }) => {
            const slotStartMinutes = slots[quarterIndex];

            if (slotStartMinutes === undefined) {
              return (
                <span
                  className={styles.emptySlot}
                  key={`${hourStartMinutes}-${quarterLabel}`}
                />
              );
            }

            return renderSlot(slotStartMinutes);
          })}
        </div>
      </div>
    );
  };

  return (
    <Form.Item label="Выберите время">
      <Form.Item
        name="timeRange"
        noStyle
        rules={[{ validator: validateTimeRange }]}
      >
        <TimeRangeFormField />
      </Form.Item>
      <div className={styles.selector}>
        <BookingTimeRangeSelectorSummary rangeSummary={rangeSummary} />
        {tableId && (isSlotsLoading || isSlotsFetching) ? (
          <div className={styles.gridWrapper}>
            <div className={styles.timeHeader}>
              <span />
              <div className={styles.hourLabels}>
                {hourLabels.map((hourLabel) => (
                  <span key={hourLabel}>{hourLabel}</span>
                ))}
              </div>
            </div>
            <div className={styles.minuteGrid}>
              {quarterLabels.map((quarterLabel) =>
                renderLoadingMinuteRow(quarterLabel, hourLabels),
              )}
            </div>
          </div>
        ) : (
          <div
            className={styles.gridWrapper}
            onMouseLeave={() => setHoveredEndMinutes(null)}
          >
            <div className={styles.timeHeader}>
              <span />
              <div className={styles.hourLabels}>
                {hourSlotGroups.map(({ hourStartMinutes }) => (
                  <span key={hourStartMinutes}>
                    {formatBookingSlotTime(hourStartMinutes)}
                  </span>
                ))}
              </div>
            </div>
            <div className={styles.minuteGrid}>
              {quarterLabels.map(renderMinuteRow)}
            </div>
          </div>
        )}
        <Typography.Text className={styles.hint} type="secondary">
          <InfoCircleOutlined className={styles.hintIcon} />
          Длительность бронирования может составлять от{' '}
          {BOOKING_MIN_DURATION_MINUTES} минут до {BOOKING_MAX_DURATION_HOURS}{' '}
          часов.
        </Typography.Text>
      </div>
    </Form.Item>
  );
};
