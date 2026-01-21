import type { FC } from 'react';
import { Navigate, useParams } from 'react-router';

import { useUserById } from '@/api/hooks/users/user-by-id.query';
import { Loader } from '@/components/loader';
import { UserPanel } from '@/components/user-panel';
import { AppRoute } from '@/constants/app-route.constants';

export const UserPage: FC = () => {
  const { id } = useParams();
  const { data: user, isPending, isError } = useUserById(id ?? '');

  if (isPending) {
    return <Loader />;
  }

  if (isError) {
    return <h1>Something went wrong</h1>;
  }

  if (!user) {
    return <Navigate to={AppRoute.NOT_FOUND} />;
  }

  return <UserPanel user={user} />;
};
