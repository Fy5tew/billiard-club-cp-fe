import { Typography } from 'antd';
import type { FC } from 'react';
import { Navigate, useParams } from 'react-router';

import { AppRoute } from '@/constants/app-route.constants';

export const BookingPage: FC = () => {
  const { id } = useParams();

  if (!id) {
    return <Navigate to={AppRoute.NOT_FOUND} />;
  }

  return (
    <div>
      <Typography.Title>Booking Page</Typography.Title>
      <Typography.Paragraph>Booking id: {id}</Typography.Paragraph>
    </div>
  );
};
