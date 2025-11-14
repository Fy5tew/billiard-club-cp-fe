import type { AxiosInstance } from 'axios';
import { useMemo, type FC, type PropsWithChildren } from 'react';

import { HttpClient } from '@/api/services/http-client.service';

import {
  HttpClientContext,
  type HttpClientContextValue,
} from './http-client.context';

export type HttpClientProviderProps = PropsWithChildren & {
  axiosInstance: AxiosInstance;
  apiBasePath?: string;
  requestTimeout?: number;
};

export const HttpClientProvider: FC<HttpClientProviderProps> = ({
  apiBasePath,
  requestTimeout,
  axiosInstance,
  children,
}) => {
  const httpClient = useMemo(
    () => new HttpClient(axiosInstance, apiBasePath, requestTimeout),
    [apiBasePath, axiosInstance, requestTimeout],
  );

  const value: HttpClientContextValue = useMemo(
    () => ({ httpClient }),
    [httpClient],
  );

  return (
    <HttpClientContext.Provider value={value}>
      {children}
    </HttpClientContext.Provider>
  );
};
