import { BilliardTableStatus } from '@/api/types/billiard-tables.types';

export const billiardTableStatusToText = (
  status: BilliardTableStatus,
): string => {
  return {
    [BilliardTableStatus.Available]: 'Доступен',
    [BilliardTableStatus.Blocked]: 'Заблокирован',
    [BilliardTableStatus.Maintenance]: 'Обслуживание',
  }[status];
};
