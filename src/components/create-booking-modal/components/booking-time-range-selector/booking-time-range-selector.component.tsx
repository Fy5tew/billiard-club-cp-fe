import { Form, TimePicker } from 'antd';
import dayjs, { Dayjs } from 'dayjs';
import type { FC } from 'react';

import { useBookedSlotsForBilliardTable } from '@/api/hooks/bookings/booked-slots-for-billiard-table.query';

import type { BookingTimeRangeSelectorProps } from './booking-time-range-selector.types';
import type { CreateBookingForm } from '../../create-booking-modal.types';

const WORK_START_HOUR = 9;
const WORK_END_HOUR = 24;

export const BookingTimeRangeSelector: FC<BookingTimeRangeSelectorProps> = ({
  tableId,
}) => {
  const form = Form.useFormInstance<CreateBookingForm>();

  const rangeValue = Form.useWatch('timeRange', form);
  const hasStartValue = !!rangeValue?.[0];

  const { data: bookedSlots, isPending: isSlotsLoading } =
    useBookedSlotsForBilliardTable(tableId, {
      date: form.getFieldValue('date').toISOString(),
    });

  const isDisabledTime = (
    _: any,
    type: 'start' | 'end',
    info: { from?: Dayjs },
  ) => {
    const currentDate = dayjs().utc(true);
    const selectedDate: Dayjs = form.getFieldValue('date');
    const selectedStartTime = info.from || form.getFieldValue('timeRange')?.[0];

    const isCurrentDay =
      selectedDate && currentDate.isSame(selectedDate, 'day');

    const bookedRanges =
      bookedSlots?.map((slot) => ({
        start:
          dayjs.utc(slot.start).hour() * 60 + dayjs.utc(slot.start).minute(),
        end: dayjs.utc(slot.end).hour() * 60 + dayjs.utc(slot.end).minute(),
      })) || [];

    const isTimePointDisabled = (totalMins: number) => {
      if (totalMins < WORK_START_HOUR * 60 || totalMins >= WORK_END_HOUR * 60)
        return true;

      if (
        isCurrentDay &&
        totalMins < currentDate.hour() * 60 + currentDate.minute()
      )
        return true;

      if (type === 'start') {
        return bookedRanges.some(
          (slot) => totalMins >= slot.start && totalMins < slot.end,
        );
      } else {
        if (!selectedStartTime) return false;
        const startMins =
          selectedStartTime.hour() * 60 + selectedStartTime.minute();

        if (totalMins <= startMins) return true;

        const nextBooking = bookedRanges
          .filter((slot) => slot.start >= startMins)
          .sort((a, b) => a.start - b.start)[0];

        if (nextBooking && totalMins > nextBooking.start) return true;

        return bookedRanges.some(
          (slot) => totalMins > slot.start && totalMins < slot.end,
        );
      }
    };

    return {
      disabledHours: () => {
        const hours = Array.from({ length: 24 }, (_, i) => i);
        return hours.filter((h) => {
          const possibleMinutes = [0, 15, 30, 45];
          const hasAnyValidMinute = possibleMinutes.some(
            (m) => !isTimePointDisabled(h * 60 + m),
          );
          return !hasAnyValidMinute;
        });
      },

      disabledMinutes: (selectedHour: number) => {
        const minutes = [0, 15, 30, 45];
        return minutes.filter((m) =>
          isTimePointDisabled(selectedHour * 60 + m),
        );
      },
    };
  };

  return (
    <Form.Item
      name="timeRange"
      label="Выберите время (9:00 - 23:30)"
      rules={[
        { required: true, message: 'Выберите интервал' },
        {
          validator: (_, value) => {
            if (value && value[0] && value[1] && value[0].isSame(value[1])) {
              return Promise.reject(
                new Error('Время начала и конца не может совпадать'),
              );
            }
            return Promise.resolve();
          },
        },
      ]}
    >
      <TimePicker.RangePicker
        format="HH:mm"
        placeholder={['Начало бронирования', 'Конец бронирования']}
        minuteStep={15}
        disabledTime={isDisabledTime}
        onCalendarChange={(values) => {
          if (values && values[0] && !values[1]) {
            form.setFieldValue('timeRange', [values[0], null]);
          }
        }}
        allowClear={false}
        disabled={isSlotsLoading || [false, !hasStartValue]}
        hideDisabledOptions
        style={{ width: '100%' }}
      />
    </Form.Item>
  );
};
