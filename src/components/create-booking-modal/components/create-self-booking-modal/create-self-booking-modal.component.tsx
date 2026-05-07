import { Form, Modal, notification } from 'antd';
import dayjs from 'dayjs';
import type { FC } from 'react';

import { useCreateBooking } from '@/api/hooks/bookings/create-booking.mutation';

import type { CreateSelfBookingModalProps } from './create-self-booking-modal.types';
import styles from '../../create-booking-modal.styles.module.scss';
import type { CreateBookingForm } from '../../create-booking-modal.types';
import { BookingDateSelector } from '../booking-date-selector/booking-date-selector.component';
import { BookingTimeRangeSelector } from '../booking-time-range-selector/booking-time-range-selector.component';
import { getBookingDateTimeRange } from '../booking-time-range-selector/booking-time-range-selector.utils';

export const CreateSelfBookingModal: FC<CreateSelfBookingModalProps> = ({
  visible,
  onCancel,
  tableId,
  tableTitle,
  hourlyPrice,
}) => {
  const [form] = Form.useForm<CreateBookingForm>();
  const selectedDate =
    Form.useWatch('date', form) ?? dayjs().utc(true).startOf('day');
  const timeSelectorKey = selectedDate.format('YYYY-MM-DD');

  const { mutateAsync: createBooking, isPending: isMutationPending } =
    useCreateBooking();

  const handleOk = async () => {
    try {
      const values = await form.validateFields();
      const { date, timeRange } = values;
      const { startTime, endTime } = getBookingDateTimeRange(date, timeRange);

      await createBooking({
        billiardTableId: tableId,
        startTime,
        endTime,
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

  return (
    <Modal
      title={`Забронировать '${tableTitle}'`}
      className={styles.modal}
      open={visible}
      okText="Забронировать"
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
        <BookingDateSelector />
        <BookingTimeRangeSelector
          key={timeSelectorKey}
          tableId={tableId}
          hourlyPrice={hourlyPrice}
        />
      </Form>
    </Modal>
  );
};
