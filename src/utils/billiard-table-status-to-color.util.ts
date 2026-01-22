import type { PresetStatusColorType } from 'antd/es/_util/colors';

import { BilliardTableStatus } from '@/api/types/billiard-tables.types';

export const billiardTableStatusToColor = (
  status: BilliardTableStatus,
): PresetStatusColorType => {
  const statusColors: Record<BilliardTableStatus, PresetStatusColorType> = {
    [BilliardTableStatus.Available]: 'success',
    [BilliardTableStatus.Blocked]: 'error',
    [BilliardTableStatus.Maintenance]: 'warning',
  };
  return statusColors[status];
};
