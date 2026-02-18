import { Form, Select } from 'antd';
import { useMemo, type FC } from 'react';

import { useUsersSimplified } from '@/api/hooks/users/users-simplified.query';

export const BookingUserSelector: FC = () => {
  const { data: users, isLoading } = useUsersSimplified();

  const options = useMemo(() => {
    if (!users) {
      return [];
    }

    return users.map(({ id, name, surname, email }) => ({
      id,
      label: `${surname} ${name} (${email})`,
    }));
  }, [users]);

  return (
    <Form.Item
      name="userId"
      label="Выберите пользователя"
      rules={[{ required: true, message: 'Это поле обязательно' }]}
    >
      <Select
        options={options}
        disabled={isLoading}
        fieldNames={{ label: 'label', value: 'id' }}
        showSearch={{
          filterOption: (input, option) => {
            const label = option?.label?.toLowerCase() ?? '';
            const searchTerms = input.toLowerCase().trim().split(/\s+/);
            return searchTerms.every((term) => label.includes(term));
          },
        }}
        notFoundContent="Пользователь не найден"
      />
    </Form.Item>
  );
};
