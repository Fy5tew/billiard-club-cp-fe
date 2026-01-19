import { QueryClientProvider } from '@tanstack/react-query';
import { App as AntdApp, ConfigProvider as AntdConfigProvider } from 'antd';
import type { FC } from 'react';
import { BrowserRouter } from 'react-router';

import { ApiProvider } from './api/contexts/api';
import { HttpClientProvider } from './api/contexts/http-client';
import { axiosInstance } from './config/axios-instance.config';
import { Config } from './config/env.config';
import { queryClient } from './config/query-client.config';
import { THEME } from './constants/theme.constants';
import { routes } from './routes';

export const App: FC = () => {
  return (
    <AntdConfigProvider theme={THEME}>
      <AntdApp>
        <HttpClientProvider
          axiosInstance={axiosInstance}
          apiBasePath={Config.API_BASE_PATH}
          requestTimeout={Config.API_REQUEST_TIMEOUT}
        >
          <ApiProvider>
            <QueryClientProvider client={queryClient}>
              <BrowserRouter>{routes}</BrowserRouter>
            </QueryClientProvider>
          </ApiProvider>
        </HttpClientProvider>
      </AntdApp>
    </AntdConfigProvider>
  );
};
