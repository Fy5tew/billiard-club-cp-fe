import type { AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios';

export type HttpRequestOptions = Pick<
  AxiosRequestConfig,
  'params' | 'paramsSerializer' | 'responseType' | 'timeout'
> & {
  contentType?: string;
  abortSignal?: AbortSignal;
};

export class HttpClient {
  private readonly axios: AxiosInstance;
  private readonly apiBasePath?: string;
  private readonly requestTimeout?: number;

  constructor(
    axios: AxiosInstance,
    apiBasePath?: string,
    requestTimeout?: number,
  ) {
    this.axios = axios;
    this.apiBasePath = apiBasePath;
    this.requestTimeout = requestTimeout;
  }

  public async get<Response>(
    path: string,
    options?: HttpRequestOptions,
  ): Promise<Response> {
    return this.mapResponseToData(
      await this.axios.get<Response>(
        path,
        this.mapRequestOptionsToAxiosConfig(options),
      ),
    );
  }

  public async post<Data, Response>(
    path: string,
    data?: Data,
    options?: HttpRequestOptions,
  ): Promise<Response> {
    return this.mapResponseToData(
      await this.axios.post<Response>(
        path,
        data,
        this.mapRequestOptionsToAxiosConfig(options),
      ),
    );
  }

  public async put<Data, Response>(
    path: string,
    data?: Data,
    options?: HttpRequestOptions,
  ): Promise<Response> {
    return this.mapResponseToData(
      await this.axios.put<Response>(
        path,
        data,
        this.mapRequestOptionsToAxiosConfig(options),
      ),
    );
  }

  public async patch<Data, Response>(
    path: string,
    data?: Data,
    options?: HttpRequestOptions,
  ): Promise<Response> {
    return this.mapResponseToData(
      await this.axios.patch<Response>(
        path,
        data,
        this.mapRequestOptionsToAxiosConfig(options),
      ),
    );
  }

  public async delete<Response>(
    path: string,
    options?: HttpRequestOptions,
  ): Promise<Response> {
    return this.mapResponseToData(
      await this.axios.delete<Response>(
        path,
        this.mapRequestOptionsToAxiosConfig(options),
      ),
    );
  }

  private mapRequestOptionsToAxiosConfig(
    options?: HttpRequestOptions,
  ): AxiosRequestConfig {
    const {
      abortSignal,
      contentType = 'application/json',
      responseType = 'json',
      timeout = this.requestTimeout,
      ...rest
    } = options ?? {};

    return {
      headers: {
        'Cache-Control': 'no-cache',
        'Content-Type': contentType,
      },
      baseURL: this.apiBasePath,
      responseType: responseType,
      signal: abortSignal,
      timeout,
      ...rest,
    };
  }

  private mapResponseToData<Response>(
    response: AxiosResponse<Response>,
  ): Response {
    return response.data;
  }
}
