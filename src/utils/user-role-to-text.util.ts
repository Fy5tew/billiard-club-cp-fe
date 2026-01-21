import { UserRole } from '@/api/types/users.types';

export const userRoleToText = (role: UserRole): string => {
  return {
    [UserRole.User]: 'Пользователь',
    [UserRole.Manager]: 'Менеджер',
    [UserRole.Admin]: 'Администратор',
  }[role];
};
