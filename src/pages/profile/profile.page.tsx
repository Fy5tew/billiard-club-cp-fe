import type { FC } from 'react';
import { useParams } from 'react-router';

import { useUserById } from '@/api/hooks/users/user-by-id.query';

export const ProfilePage: FC = () => {
  const { id: idParam } = useParams();

  const { data: user, isPending, isError } = useUserById(idParam ?? '');

  if (isPending) {
    return <h1>Loading...</h1>;
  }

  if (isError) {
    return <h1>Something went wrong...</h1>;
  }

  const { id, name, surname, email, photoUrl } = user;

  return (
    <div>
      <h1>Profile Page</h1>
      <h2>
        {name} {surname}
      </h2>
      <img src={photoUrl} />
      <p>id: {id}</p>
      <p>{email}</p>
    </div>
  );
};
