import type { FC } from 'react';

import { useCurrentUser } from '@/api/hooks/users/current-user.query';

export const ProfilePage: FC = () => {
  const { data: user, isPending, isError } = useCurrentUser();

  if (isPending) {
    return <h1>Loading...</h1>;
  }

  if (isError) {
    return <h1>Something went wrong...</h1>;
  }

  const { id, name, surname, email, status, role, photoUrl } = user;

  return (
    <div>
      <h1>Profile Page</h1>
      <h2>
        {name} {surname}
      </h2>
      <img src={photoUrl} />
      <p>id: {id}</p>
      <p>{email}</p>
      <p>Status: {status}</p>
      <p>Role: {role}</p>
    </div>
  );
};
