import { DatePicker, TimePicker, Form, Modal, notification } from 'antd';
import dayjs, { Dayjs } from 'dayjs';
import timezone from 'dayjs/plugin/timezone';
import utc from 'dayjs/plugin/utc';
import type { FC } from 'react';
import { useState } from 'react';

import { useBookedSlotsForBilliardTable } from '@/api/hooks/bookings/booked-slots-for-billiard-table.query';
import { useCreateBooking } from '@/api/hooks/bookings/create-booking.mutation';

import type { CreateBookingModalProps } from './create-booking-modal.types';

dayjs.extend(utc);
dayjs.extend(timezone);

export const CreateBookingModal: FC<CreateBookingModalProps> = ({
  visible,
  onCancel,
  tableId,
  tableTitle,
}) => {
  const [form] = Form.useForm();
  const [selectedDate, setSelectedDate] = useState<Dayjs>(
    dayjs().startOf('day'),
  );

  const { mutateAsync: createBooking, isPending: isMutationPending } =
    useCreateBooking();

  const { data: bookedSlots, isPending: isSlotsLoading } =
    useBookedSlotsForBilliardTable(tableId, {
      date: selectedDate.format('YYYY-MM-DD'),
    });

  const handleOk = async () => {
    try {
      const values = await form.validateFields();
      const { date, timeRange } = values;
      const [startTime, endTime] = timeRange;

      const finalStart = dayjs(date)
        .hour(startTime.hour())
        .minute(startTime.minute())
        .second(0)
        .utc(true);

      const finalEnd = dayjs(date)
        .hour(endTime.hour())
        .minute(endTime.minute())
        .second(0)
        .utc(true);

      await createBooking({
        billiardTableId: tableId,
        startTime: finalStart.toISOString(),
        endTime: finalEnd.toISOString(),
      });

      notification.success({ message: 'Успешно забронировано!' });
      form.resetFields();
      onCancel();
    } catch (error: any) {
      notification.error({
        message: 'Ошибка',
        description: error.response?.data?.message || 'Ошибка запроса',
      });
    }
  };

  const disabledTime = (_: any, type: 'start' | 'end') => {
    const WORK_START_HOUR = 9;
    const WORK_END_HOUR = 24;
    const selectedRange = form.getFieldValue('timeRange');
    const startValue = selectedRange?.[0];

    return {
      disabledHours: () => {
        const hours = Array.from({ length: 24 }, (_, i) => i);

        if (isSlotsLoading || !bookedSlots) {
          return hours.filter((h) => h < WORK_START_HOUR || h >= WORK_END_HOUR);
        }

        return hours.filter((h) => {
          if (h < WORK_START_HOUR || h >= WORK_END_HOUR) return true;
          if (type === 'end' && startValue && h < startValue.hour())
            return true;

          const currentTotalMinutes = h * 60;

          return bookedSlots.some((slot) => {
            const s = dayjs.utc(slot.start);
            const e = dayjs.utc(slot.end);
            const startMin = s.hour() * 60 + s.minute();
            const endMin = e.hour() * 60 + e.minute();
            return (
              currentTotalMinutes >= startMin && currentTotalMinutes < endMin
            );
          });
        });
      },
      disabledMinutes: (selectedHour: number) => {
        const minutes = [0, 30];
        if (!bookedSlots) return [];

        return minutes.filter((m) => {
          const currentTotalMinutes = selectedHour * 60 + m;

          if (type === 'end' && startValue) {
            const startTotal = startValue.hour() * 60 + startValue.minute();
            if (currentTotalMinutes <= startTotal) return true;
          }

          return bookedSlots.some((slot) => {
            const s = dayjs.utc(slot.start);
            const e = dayjs.utc(slot.end);
            const startMin = s.hour() * 60 + s.minute();
            const endMin = e.hour() * 60 + e.minute();
            return (
              currentTotalMinutes >= startMin && currentTotalMinutes < endMin
            );
          });
        });
      },
    };
  };

  return (
    <Modal
      title={`Забронировать ' ${tableTitle}'`}
      open={visible}
      onOk={handleOk}
      onCancel={onCancel}
      confirmLoading={isMutationPending}
      destroyOnClose
      width={450}
    >
      <Form
        form={form}
        layout="vertical"
        initialValues={{ date: selectedDate }}
      >
        <Form.Item
          name="date"
          label="Выберите день"
          rules={[{ required: true, message: 'Это поле обязательно' }]}
        >
          <DatePicker
            style={{ width: '100%' }}
            disabledDate={(current) =>
              current && current < dayjs().startOf('day')
            }
            onChange={(date) => {
              if (date) {
                setSelectedDate(date);
                form.setFieldValue('timeRange', null);
              }
            }}
            placeholder="Выберите день"
          />
        </Form.Item>

        <Form.Item
          name="timeRange"
          label="Выберите время (9:00 - 00:00)"
          rules={[
            { required: true, message: 'Выберите интервал' },
            {
              validator: (_, value) => {
                if (
                  value &&
                  value[0] &&
                  value[1] &&
                  value[0].isSame(value[1])
                ) {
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
            minuteStep={30}
            style={{ width: '100%' }}
            disabledTime={disabledTime}
            hideDisabledOptions
            placeholder={['Начало бронирования', 'Конец бронирования']}
          />
        </Form.Item>
      </Form>
    </Modal>
  );
};
