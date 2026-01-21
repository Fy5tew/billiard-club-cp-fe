import type { PresetStatusColorType } from 'antd/es/_util/colors';

import { UserStatus } from '@/api/types/users.types';

export const userStatusToColor = (
  status: UserStatus,
): PresetStatusColorType => {
  const statusColors: Record<UserStatus, PresetStatusColorType> = {
    [UserStatus.Pending]: 'warning',
    [UserStatus.Active]: 'success',
    [UserStatus.Blocked]: 'error',
  };
  return statusColors[status];
};
