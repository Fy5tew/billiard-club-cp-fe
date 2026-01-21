import type { PresetStatusColorType } from 'antd/es/_util/colors';

import { UserRole } from '@/api/types/users.types';

export const userRoleToColor = (role: UserRole): PresetStatusColorType => {
  const rolesColors: Record<UserRole, PresetStatusColorType> = {
    [UserRole.User]: 'default',
    [UserRole.Manager]: 'warning',
    [UserRole.Admin]: 'error',
  };
  return rolesColors[role];
};
