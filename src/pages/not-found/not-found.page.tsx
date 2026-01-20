import { Flex, Typography } from 'antd';
import type { FC } from 'react';
import { Link } from 'react-router';

import { AppRoute } from '@/constants/app-route.constants';

import styles from './not-found.styles.module.scss';

export const NotFoundPage: FC = () => {
  return (
    <Flex vertical align="center" justify="center" flex={1}>
      <Typography.Title className={styles.title}>404</Typography.Title>
      <Typography.Title className={styles.title}>Не найдено</Typography.Title>
      <Typography.Paragraph>
        Похоже, такой страницы не существует или она была удалена.{' '}
        <Link to={AppRoute.HOME}>Вернуться на главную</Link>
      </Typography.Paragraph>
    </Flex>
  );
};
