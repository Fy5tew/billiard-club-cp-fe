import type { StateCreator } from 'zustand';

import { DEFAULT_AUTH_STATE } from './auth.constants';
import type { AuthState } from './auth.types';

export const authSlice: StateCreator<AuthState> = (set) => ({
  ...DEFAULT_AUTH_STATE,

  setAccessToken: (token) => set({ accessToken: token }),
  resetAuth: () => set({ accessToken: null }),
});
