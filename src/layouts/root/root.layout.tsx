import type { FC } from 'react';
import { Outlet } from 'react-router';

import { RemoveTrailingSlash } from '@/components/remove-trailing-slash';

export const RootLayout: FC = () => {
  return (
    <RemoveTrailingSlash>
      <Outlet />
    </RemoveTrailingSlash>
  );
};
