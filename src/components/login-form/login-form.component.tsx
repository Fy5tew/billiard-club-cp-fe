import { zodResolver } from '@hookform/resolvers/zod';
import { Button, Form, Input } from 'antd';
import type { FC } from 'react';
import { Controller, useForm } from 'react-hook-form';

import styles from './login-form.styles.module.scss';
import type { LoginFormProps } from './login-form.types';
import { loginSchema, type LoginSchema } from './login-form.validation';

export const LoginForm: FC<LoginFormProps> = ({ onSubmit }) => {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginSchema>({
    resolver: zodResolver(loginSchema),
  });

  return (
    <Form
      className={styles.loginForm}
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
      <Form.Item>
        <Button type="primary" htmlType="submit">
          Войти
        </Button>
      </Form.Item>
    </Form>
  );
};
