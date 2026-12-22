import axios from 'axios';

import { ApiPath } from '@/api/constants/api-path.constants';
import { Config } from '@/config/env.config';

export const getBackendVersion = async (signal: AbortSignal) => {
  // A public version check should never trigger token refresh.
  const { data } = await axios.get<{ version: string }>(ApiPath.VERSION, {
    baseURL: Config.API_BASE_PATH,
    timeout: Config.API_REQUEST_TIMEOUT,
    signal,
  });

  return typeof data?.version === 'string' && data.version
    ? data.version
    : null;
};
