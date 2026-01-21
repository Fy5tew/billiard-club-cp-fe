import { UserStatus } from '@/api/types/users.types';

export const userStatusToText = (status: UserStatus): string => {
  return {
    [UserStatus.Pending]: 'Не активирован',
    [UserStatus.Active]: 'Активен',
    [UserStatus.Blocked]: 'Заблокирован',
  }[status];
};
