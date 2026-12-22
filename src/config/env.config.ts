const envVars = import.meta.env;

export const Config = {
  BUILD_VERSION: String(envVars['VITE_BUILD_VERSION'] || 'local'),
  SHOW_VERSIONS: ['true'].includes(String(envVars['VITE_SHOW_VERSIONS'])),
  API_BASE_PATH: String(envVars['VITE_API_BASE_PATH']),
  API_REQUEST_TIMEOUT: Number(envVars['VITE_API_REQUEST_TIMEOUT']),
  API_REQUEST_STALE_TIME: Number(envVars['VITE_API_REQUEST_STALE_TIME']),
  API_REQUEST_RETRIES: Number(envVars['VITE_API_REQUEST_RETRIES']),
} as const;
