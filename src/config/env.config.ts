const envVars = import.meta.env;

export const Config = {
  API_BASE_PATH: String(envVars['VITE_API_BASE_PATH']),
  API_REQUEST_TIMEOUT: Number(envVars['VITE_API_REQUEST_TIMEOUT']),
  API_REQUEST_STALE_TIME: Number(envVars['VITE_API_REQUEST_STALE_TIME']),
  API_REQUEST_RETRIES: Number(envVars['VITE_API_REQUEST_RETRIES']),
} as const;
