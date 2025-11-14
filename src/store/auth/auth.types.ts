export type AuthValues = {
  accessToken: string | null;
};

export type AuthActions = {
  setAccessToken: (token?: string) => void;
  resetAuth: () => void;
};

export type AuthState = AuthValues & AuthActions;
