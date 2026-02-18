import { DatePicker, Form } from 'antd';
import dayjs, { Dayjs } from 'dayjs';
import type { FC } from 'react';

import type { CreateBookingForm } from '../../create-booking-modal.types';

export const BookingDateSelector: FC = () => {
  const form = Form.useFormInstance<CreateBookingForm>();

  const isDisabledDate = (current: Dayjs) => {
    return current && current < dayjs().utc(true).startOf('day');
  };

  const handleChange = (date: Dayjs | null) => {
    if (date) {
      form.setFieldValue('timeRange', null);
    }
  };

  return (
    <Form.Item
      name="date"
      label="Выберите день"
      rules={[{ required: true, message: 'Это поле обязательно' }]}
    >
      <DatePicker
        placeholder="Выберите день"
        disabledDate={isDisabledDate}
        onChange={handleChange}
        style={{ width: '100%' }}
      />
    </Form.Item>
  );
};
