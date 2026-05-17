import { Card, Flex, Typography } from 'antd';
import { useEffect, type FC } from 'react';
import { Link, useSearchParams } from 'react-router';

import { useActivate } from '@/api/hooks/auth/activate.mutation';
import { Loader } from '@/components/loader';
import { AppRoute } from '@/constants/app-route.constants';

import styles from './activation.styles.module.scss';

export const ActivationPage: FC = () => {
  const [searchParams] = useSearchParams();
  const activationToken = searchParams.get('token');

  const { mutateAsync: activate, isPending, isError } = useActivate();

  useEffect(() => {
    if (activationToken) {
      void activate({ activationToken });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (isPending) {
    return <Loader />;
  }

  if (!activationToken || isError) {
    return (
      <Card className={styles.panel} styles={{ body: { height: '100%' } }}>
        <Flex
          className={styles.wrapper}
          vertical
          align="center"
          justify="center"
          flex={1}
        >
          <Typography.Title level={2}>Активация аккаунта</Typography.Title>
          <Typography.Paragraph>
            Возникли проблемы с активацией аккаунта.
          </Typography.Paragraph>
          <Typography.Paragraph>
            Попробуйте перейти по ссылке из письма снова.
          </Typography.Paragraph>
        </Flex>
      </Card>
    );
  }

  return (
    <Card className={styles.panel} styles={{ body: { height: '100%' } }}>
      <Flex
        className={styles.wrapper}
        vertical
        align="center"
        justify="center"
        flex={1}
      >
        <Typography.Title level={2}>Активация аккаунта</Typography.Title>
        <Typography.Paragraph>
          Ваш аккаунт упешно активирован!
        </Typography.Paragraph>
        <Typography.Paragraph>
          Теперь вы можете войти в систему на{' '}
          <Link to={AppRoute.LOGIN}>странице входа</Link>
        </Typography.Paragraph>
      </Flex>
    </Card>
  );
};
