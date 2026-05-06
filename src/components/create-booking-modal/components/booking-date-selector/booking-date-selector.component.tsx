import { Form } from 'antd';
import dayjs, { type Dayjs } from 'dayjs';
import type { FC } from 'react';

import styles from './booking-date-selector.styles.module.scss';
import type { CreateBookingForm } from '../../create-booking-modal.types';

const BOOKING_DAYS_AHEAD = 7;

const weekdayFormatter = new Intl.DateTimeFormat('ru-RU', { weekday: 'short' });
const dateFormatter = new Intl.DateTimeFormat('ru-RU', {
  day: '2-digit',
  month: 'short',
});

type BookingDateFieldProps = {
  value?: Dayjs;
  onChange?: (value: Dayjs) => void;
  onDateSelect: (date: Dayjs) => void;
};

const capitalizeLabel = (value: string) =>
  value.charAt(0).toUpperCase() + value.slice(1);

const getAvailableBookingDates = (): Dayjs[] => {
  const today = dayjs().utc(true).startOf('day');

  return Array.from({ length: BOOKING_DAYS_AHEAD + 1 }, (_, index) =>
    today.add(index, 'day'),
  );
};

const getWeekdayLabel = (date: Dayjs) =>
  capitalizeLabel(weekdayFormatter.format(date.toDate()).replace('.', ''));

const getDateLabel = (date: Dayjs) =>
  capitalizeLabel(dateFormatter.format(date.toDate()).replace('.', ''));

const isWeekendDate = (date: Dayjs) => {
  const day = date.day();

  return day === 0 || day === 6;
};

const getDayButtonClassName = (isActive: boolean, isToday: boolean) =>
  [
    styles.dayButton,
    isActive ? styles.dayButtonActive : '',
    isToday ? styles.dayButtonToday : '',
  ]
    .filter(Boolean)
    .join(' ');

const getWeekdayClassName = (isWeekend: boolean) =>
  [styles.dayWeekday, isWeekend ? styles.dayWeekdayWeekend : '']
    .filter(Boolean)
    .join(' ');

const BookingDateField: FC<BookingDateFieldProps> = ({
  value,
  onChange,
  onDateSelect,
}) => {
  const selectedDate = value ?? dayjs().utc(true).startOf('day');
  const today = dayjs().utc(true);
  const availableDates = getAvailableBookingDates();

  const handleDateClick = (date: Dayjs) => {
    if (selectedDate.isSame(date, 'day')) {
      return;
    }

    onDateSelect(date);
    onChange?.(date);
  };

  return (
    <div className={styles.days}>
      {availableDates.map((date) => {
        const isActive = selectedDate.isSame(date, 'day');
        const isToday = date.isSame(today, 'day');
        const isWeekend = isWeekendDate(date);

        return (
          <button
            key={date.format('YYYY-MM-DD')}
            aria-pressed={isActive}
            className={getDayButtonClassName(isActive, isToday)}
            type="button"
            onClick={() => handleDateClick(date)}
          >
            <span className={getWeekdayClassName(isWeekend)}>
              {getWeekdayLabel(date)}
            </span>
            <span className={styles.dayDate}>{getDateLabel(date)}</span>
            {isToday ? (
              <span className={styles.todayBadge}>Сегодня</span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
};

export const BookingDateSelector: FC = () => {
  const form = Form.useFormInstance<CreateBookingForm>();

  const handleDateSelect = (date: Dayjs) => {
    form.setFields([
      {
        name: 'date',
        value: date,
      },
      {
        name: 'timeRange',
        value: null,
        errors: [],
        warnings: [],
      },
    ]);
  };

  return (
    <Form.Item
      name="date"
      label="Выберите день"
      rules={[{ required: true, message: 'Это поле обязательно' }]}
    >
      <BookingDateField onDateSelect={handleDateSelect} />
    </Form.Item>
  );
};
