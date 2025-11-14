import type { FC } from 'react';
import { Navigate, useLocation } from 'react-router';

import type { RemoveTrailingSlashProps } from './remove-trailing-slash.types';

export const RemoveTrailingSlash: FC<RemoveTrailingSlashProps> = ({
  children,
}) => {
  const location = useLocation();

  // If the last character of the url is '/'
  if (location.pathname.match('/.*/$')) {
    return (
      <Navigate
        replace
        to={{
          pathname: location.pathname.replace(/\/+$/, ''),
          search: location.search,
        }}
      />
    );
  } else return children;
};
