import { Card, Flex, Spin, Typography } from 'antd';
import type { FC } from 'react';
import { Link, useNavigate } from 'react-router';

import { useRegister } from '@/api/hooks/auth';
import { PageHeader } from '@/components/page-header';
import { RegisterForm, type RegisterSchema } from '@/components/register-form';
import { AppRoute } from '@/constants/app-route.constants';

import styles from './register.styles.module.scss';

export const RegisterPage: FC = () => {
  const navigate = useNavigate();

  const { isPending, mutateAsync: registerAccount } = useRegister();

  const handleSubmit = async (data: RegisterSchema) => {
    await registerAccount(data);
    void navigate(AppRoute.LOGIN);
  };

  return (
    <Flex vertical align="center" justify="center" flex={1}>
      <Card className={styles.panel}>
        <Spin size="large" spinning={isPending}>
          <Flex vertical align="center" gap="large">
            <PageHeader
              eyebrow="Аутентификация"
              title="Регистрация"
              subtitle="Получить доступ к бронированиям и турнирам"
              align="center"
              compact
            />
            <RegisterForm onSubmit={handleSubmit} />
            <Typography.Text>
              Уже есть аккаунт? <Link to={AppRoute.LOGIN}>Войдите</Link>
            </Typography.Text>
          </Flex>
        </Spin>
      </Card>
    </Flex>
  );
};
