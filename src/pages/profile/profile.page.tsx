import type { FC } from 'react';

import { useCurrentUser } from '@/api/hooks/users/current-user.query';
import { Loader } from '@/components/loader';
import { UserPanel } from '@/components/user-panel';

export const ProfilePage: FC = () => {
  const { data: user, isPending, isError } = useCurrentUser();

  if (isPending) {
    return <Loader />;
  }

  if (isError) {
    return <h1>Something went wrong...</h1>;
  }

  return <UserPanel user={user} />;
};
