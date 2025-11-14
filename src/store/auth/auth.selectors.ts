import type { AuthState } from './auth.types';

export const selectAccessToken = (state: AuthState) => state.accessToken;
export const selectIsLoggedIn = (state: AuthState) => !!state.accessToken;

export const selectSetAccessToken = (state: AuthState) => state.setAccessToken;
export const selectResetAuth = (state: AuthState) => state.resetAuth;
