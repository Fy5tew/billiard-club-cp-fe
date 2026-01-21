import axios, {
  AxiosError,
  HttpStatusCode,
  type InternalAxiosRequestConfig,
} from 'axios';

import { ApiPath } from '@/api/constants/api-path.constants';
import { AuthService } from '@/api/services/auth.service';
import { HttpClient } from '@/api/services/http-client.service';
import { useAuthStore } from '@/store/auth';

import { Config } from './env.config';

type RequestConfigWithRetry = InternalAxiosRequestConfig & {
  _retry?: boolean;
};

type RequestError = AxiosError & {
  config?: RequestConfigWithRetry;
};

let isRefreshing = false;
const failedRequestsQueue: {
  resolve: (value?: unknown) => void;
  reject: (reason?: unknown) => void;
}[] = [];

export const axiosInstance = axios.create({ withCredentials: true });

axiosInstance.interceptors.request.use((config) => {
  const accessToken = useAuthStore.getState().accessToken;

  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }

  return config;
});

axiosInstance.interceptors.response.use(
  undefined,
  async (error: RequestError) => {
    const originalRequest = error.config;
    const isUnauthorized =
      error.response?.status === HttpStatusCode.Unauthorized;

    if (
      [ApiPath.LOGIN, ApiPath.REFRESH, ApiPath.ACTIVATE].some((path) =>
        originalRequest?.url?.includes(path),
      )
    ) {
      return Promise.reject(error);
    }

    if (isUnauthorized && originalRequest && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        if (isRefreshing) {
          return new Promise((resolve, reject) => {
            failedRequestsQueue.push({ resolve, reject });
          })
            .then(() => axiosInstance(originalRequest))
            .catch(() => Promise.reject(error));
        }

        isRefreshing = true;

        const authService = new AuthService(
          new HttpClient(
            axios.create({ withCredentials: true }),
            Config.API_BASE_PATH,
            Config.API_REQUEST_TIMEOUT,
          ),
        );

        const response = await authService.refresh();

        useAuthStore.getState().setAccessToken(response.accessToken);

        failedRequestsQueue.forEach((p) => p.resolve());

        return axiosInstance(originalRequest);
      } catch {
        useAuthStore.getState().resetAuth();
        failedRequestsQueue.forEach((p) => p.reject());
        return Promise.reject(error);
      } finally {
        isRefreshing = false;
        failedRequestsQueue.length = 0;
      }
    }

    return Promise.reject(error);
  },
);
