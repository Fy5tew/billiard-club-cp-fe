import type { BaseType } from 'antd/es/typography/Base';

import { UserStatus } from '@/api/types/users.types';

export const userStatusToColor = (status: UserStatus): BaseType => {
  const statusColors: Record<UserStatus, BaseType> = {
    [UserStatus.Pending]: 'warning',
    [UserStatus.Active]: 'success',
    [UserStatus.Blocked]: 'danger',
  };
  return statusColors[status];
};
