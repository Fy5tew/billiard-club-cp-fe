import { Card, Flex, Spin, Typography } from 'antd';
import type { FC } from 'react';
import { Link, useNavigate } from 'react-router';

import { useLogin } from '@/api/hooks/auth';
import { LoginForm, type LoginSchema } from '@/components/login-form';
import { PageHeader } from '@/components/page-header';
import { AppRoute } from '@/constants/app-route.constants';
import { selectSetAccessToken, useAuthStore } from '@/store/auth';

import styles from './login.styles.module.scss';

export const LoginPage: FC = () => {
  const navigate = useNavigate();
  const setAccessToken = useAuthStore(selectSetAccessToken);

  const { isPending, mutateAsync: login } = useLogin();

  const handleSubmit = async (data: LoginSchema) => {
    const { accessToken } = await login(data);
    setAccessToken(accessToken);
    void navigate(AppRoute.HOME);
  };

  return (
    <Flex vertical align="center" justify="center" flex={1}>
      <Card className={styles.panel}>
        <Spin size="large" spinning={isPending}>
          <Flex vertical align="center" gap="large">
            <PageHeader
              eyebrow="Аутентификация"
              title="Вход"
              subtitle="Получить доступ к бронированиям и турнирам"
              align="center"
              compact
            />
            <LoginForm onSubmit={handleSubmit} />
            <Typography.Text>
              Ещё нет аккаунта?{' '}
              <Link to={AppRoute.REGISTER}>Зарегистрируйтесь</Link>
            </Typography.Text>
          </Flex>
        </Spin>
      </Card>
    </Flex>
  );
};
