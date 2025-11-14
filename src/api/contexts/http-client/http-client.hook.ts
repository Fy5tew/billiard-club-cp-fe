import { useContext } from 'react';

import { HttpClientContext } from './http-client.context';

export const useHttpClient = () => {
  const context = useContext(HttpClientContext);

  if (!context) {
    throw new Error(`Cannot call ${useHttpClient.name} outside context`);
  }

  return context;
};
