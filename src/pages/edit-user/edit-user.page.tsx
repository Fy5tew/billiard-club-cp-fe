import { Typography } from 'antd';
import type { FC } from 'react';
import { Navigate, useParams } from 'react-router';

import { AppRoute } from '@/constants/app-route.constants';

export const EditUserPage: FC = () => {
  const { id } = useParams();

  if (!id) {
    return <Navigate to={AppRoute.NOT_FOUND} />;
  }

  return (
    <div>
      <Typography.Title>Edit User Page</Typography.Title>
      <Typography.Paragraph>User id: {id}</Typography.Paragraph>
    </div>
  );
};
