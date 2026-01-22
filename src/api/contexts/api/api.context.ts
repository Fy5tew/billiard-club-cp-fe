import { createContext } from 'react';

import type { AuthService } from '@/api/services/auth.service';
import type { BilliardTablesService } from '@/api/services/billiard-tables.service';
import type { UsersService } from '@/api/services/users.service';

export type ApiContextValue = {
  authService: AuthService;
  usersService: UsersService;
  billiardTablesService: BilliardTablesService;
};

export const ApiContext = createContext<ApiContextValue | null>(null);
