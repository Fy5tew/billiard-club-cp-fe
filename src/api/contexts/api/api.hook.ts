import { useContext } from 'react';

import { ApiContext } from './api.context';

export const useApi = () => {
  const context = useContext(ApiContext);

  if (!context) {
    throw new Error(`Cannot use ${useApi.name} without context`);
  }

  return context;
};
