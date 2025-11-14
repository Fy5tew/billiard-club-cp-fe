import { createContext } from 'react';

import type { HttpClient } from '@/api/services/http-client.service';

export type HttpClientContextValue = {
  httpClient: HttpClient;
};

export const HttpClientContext = createContext<HttpClientContextValue | null>(
  null,
);
