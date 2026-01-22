import {
  CheckCircleOutlined,
  CloseCircleOutlined,
  SettingOutlined,
} from '@ant-design/icons';
import type { ReactNode } from 'react';

import { BilliardTableStatus } from '@/api/types/billiard-tables.types';

export const billiardTableStatusToIcon = (
  status: BilliardTableStatus,
): ReactNode => {
  return {
    [BilliardTableStatus.Available]: <CheckCircleOutlined />,
    [BilliardTableStatus.Blocked]: <CloseCircleOutlined />,
    [BilliardTableStatus.Maintenance]: <SettingOutlined />,
  }[status];
};
