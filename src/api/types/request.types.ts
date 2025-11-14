import type { HttpRequestOptions } from '../services/http-client.service';

export type RequestOptions = Pick<HttpRequestOptions, 'abortSignal'>;
