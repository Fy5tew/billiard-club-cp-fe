import type { FC } from 'react';
import { Outlet } from 'react-router';

export const PublicLayout: FC = () => {
  return (
    <div>
      <h1>Public</h1>
      <Outlet />
    </div>
  );
};
