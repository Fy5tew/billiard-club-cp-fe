import { Typography } from 'antd';
import type { FC } from 'react';
import { Navigate, useParams } from 'react-router';

import { AppRoute } from '@/constants/app-route.constants';

export const EditTablePage: FC = () => {
  const { id } = useParams();

  if (!id) {
    return <Navigate to={AppRoute.NOT_FOUND} />;
  }

  return (
    <div>
      <Typography.Title>Edit Table Page</Typography.Title>
      <Typography.Paragraph>Table id: {id}</Typography.Paragraph>
    </div>
  );
};
