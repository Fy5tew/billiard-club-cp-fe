import { Form, Modal, notification } from 'antd';
import dayjs from 'dayjs';
import type { FC } from 'react';

import { useCreateBooking } from '@/api/hooks/bookings/create-booking.mutation';

import type { CreateSelfBookingModalProps } from './create-self-booking-modal.types';
import type { CreateBookingForm } from '../../create-booking-modal.types';
import { BookingDateSelector } from '../booking-date-selector/booking-date-selector.component';
import { BookingTimeRangeSelector } from '../booking-time-range-selector/booking-time-range-selector.component';

export const CreateSelfBookingModal: FC<CreateSelfBookingModalProps> = ({
  visible,
  onCancel,
  tableId,
  tableTitle,
}) => {
  const [form] = Form.useForm<CreateBookingForm>();

  const { mutateAsync: createBooking, isPending: isMutationPending } =
    useCreateBooking();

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

  return (
    <Modal
      title={`Забронировать '${tableTitle}'`}
      open={visible}
      okText="Забронировать"
      onOk={handleOk}
      cancelText="Отменить"
      onCancel={onCancel}
      confirmLoading={isMutationPending}
      destroyOnHidden
      width={450}
    >
      <Form
        form={form}
        layout="vertical"
        initialValues={{ date: dayjs().utc(true).startOf('day') }}
      >
        <BookingDateSelector />
        <BookingTimeRangeSelector tableId={tableId} />
      </Form>
    </Modal>
  );
};
