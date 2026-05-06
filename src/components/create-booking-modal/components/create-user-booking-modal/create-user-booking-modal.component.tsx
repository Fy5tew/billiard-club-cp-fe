import { Form, Modal, notification } from 'antd';
import dayjs from 'dayjs';
import type { FC } from 'react';

import { useCreateBookingManual } from '@/api/hooks/bookings/create-booking-manual.mutation';

import type { CreateUserBookingModalProps } from './create-user-booking-modal.types';
import styles from '../../create-booking-modal.styles.module.scss';
import type { CreateBookingForm } from '../../create-booking-modal.types';
import { BookingDateSelector } from '../booking-date-selector/booking-date-selector.component';
import { BookingTimeRangeSelector } from '../booking-time-range-selector/booking-time-range-selector.component';
import { getBookingTimeMinutes } from '../booking-time-range-selector/booking-time-range-selector.utils';
import { BookingUserSelector } from '../booking-user-selector/booking-user-selector.component';

export const CreateUserBookingModal: FC<CreateUserBookingModalProps> = ({
  visible,
  onCancel,
  tableId,
  tableTitle,
}) => {
  const [form] = Form.useForm<CreateBookingForm>();
  const selectedDate =
    Form.useWatch('date', form) ?? dayjs().utc(true).startOf('day');
  const timeSelectorKey = selectedDate.format('YYYY-MM-DD');

  const { mutateAsync: createBookingManual, isPending: isMutationPending } =
    useCreateBookingManual();

  const handleOk = async () => {
    try {
      const values = await form.validateFields();
      const { date, timeRange, userId } = values;
      const [startTime, endTime] = timeRange;

      const finalStart = dayjs(date)
        .add(getBookingTimeMinutes(startTime, date), 'minute')
        .second(0)
        .utc(true);

      const finalEnd = dayjs(date)
        .add(getBookingTimeMinutes(endTime, date), 'minute')
        .second(0)
        .utc(true);

      await createBookingManual({
        billiardTableId: tableId,
        userId,
        startTime: finalStart.toISOString(),
        endTime: finalEnd.toISOString(),
      });

      notification.success({ message: 'Бронирование успешно добавлено!' });
      form.resetFields();
      onCancel();
    } catch (error: any) {
      notification.error({
        message: 'Ошибка',
        description: error.response?.data?.message || 'Ошибка запроса',
      });
    }
  };

  return (
    <Modal
      title={`Добавить бронирование для '${tableTitle}'`}
      className={styles.modal}
      open={visible}
      okText="Добавить"
      onOk={handleOk}
      cancelText="Отменить"
      onCancel={onCancel}
      confirmLoading={isMutationPending}
      destroyOnHidden
      width={720}
    >
      <Form
        form={form}
        layout="vertical"
        initialValues={{ date: dayjs().utc(true).startOf('day') }}
      >
        <BookingUserSelector />
        <BookingDateSelector />
        <BookingTimeRangeSelector key={timeSelectorKey} tableId={tableId} />
      </Form>
    </Modal>
  );
};
