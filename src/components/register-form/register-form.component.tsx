import { zodResolver } from '@hookform/resolvers/zod';
import { Button, Form, Input } from 'antd';
import type { FC } from 'react';
import { Controller, useForm } from 'react-hook-form';

import styles from './register-form.styles.module.scss';
import type { RegisterFormProps } from './register-form.types';
import {
  registerSchema,
  type RegisterSchema,
} from './register-form.validation';

export const RegisterForm: FC<RegisterFormProps> = ({ onSubmit }) => {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterSchema>({
    resolver: zodResolver(registerSchema),
  });

  return (
    <Form
      className={styles.registerForm}
      layout="vertical"
      onFinish={handleSubmit(onSubmit)}
    >
      <Form.Item
        required
        label="Email"
        validateStatus={errors.email ? 'error' : ''}
        help={errors.email?.message}
      >
        <Controller
          name="email"
          control={control}
          render={({ field }) => (
            <Input {...field} type="email" placeholder="Введите email" />
          )}
        />
      </Form.Item>
      <Form.Item
        required
        label="Имя"
        validateStatus={errors.name ? 'error' : ''}
        help={errors.name?.message}
      >
        <Controller
          name="name"
          control={control}
          render={({ field }) => <Input {...field} placeholder="Введите имя" />}
        />
      </Form.Item>
      <Form.Item
        required
        label="Фамилия"
        validateStatus={errors.surname ? 'error' : ''}
        help={errors.surname?.message}
      >
        <Controller
          name="surname"
          control={control}
          render={({ field }) => (
            <Input {...field} placeholder="Введите фамилию" />
          )}
        />
      </Form.Item>
      <Form.Item
        required
        label="Пароль"
        validateStatus={errors.password ? 'error' : ''}
        help={errors.password?.message}
      >
        <Controller
          name="password"
          control={control}
          render={({ field }) => (
            <Input.Password {...field} placeholder="Введите пароль" />
          )}
        />
      </Form.Item>
      <Form.Item
        required
        label="Повтор пароля"
        validateStatus={errors.passwordRepeat ? 'error' : ''}
        help={errors.passwordRepeat?.message}
      >
        <Controller
          name="passwordRepeat"
          control={control}
          render={({ field }) => (
            <Input.Password {...field} placeholder="Повторите пароль" />
          )}
        />
      </Form.Item>
      <Form.Item>
        <Button type="primary" htmlType="submit">
          Зарегистрироваться
        </Button>
      </Form.Item>
    </Form>
  );
};
