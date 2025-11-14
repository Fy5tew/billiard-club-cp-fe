import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';

import { authSlice } from './auth.slice';
import type { AuthState } from './auth.types';

export const useAuthStore = create<AuthState>()(
  devtools(
    persist(authSlice, {
      name: 'auth',
      version: 1,
      partialize: ({ accessToken }) => ({ accessToken }),
    }),
    { name: 'auth-state' },
  ),
);
