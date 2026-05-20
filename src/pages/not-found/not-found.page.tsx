import { Flex, Typography } from 'antd';
import type { FC } from 'react';
import { Link } from 'react-router';

import { PageHeader } from '@/components/page-header';
import { AppRoute } from '@/constants/app-route.constants';

export const NotFoundPage: FC = () => {
  return (
    <Flex vertical align="center" justify="center" flex={1}>
      <PageHeader
        eyebrow="Страница не найдена"
        title="404"
        subtitle={
          <Typography.Paragraph>
            Похоже, такой страницы не существует или она была удалена.{' '}
            <Link to={AppRoute.HOME}>Вернуться на главную</Link>
          </Typography.Paragraph>
        }
        align="center"
        compact
      />
    </Flex>
  );
};
