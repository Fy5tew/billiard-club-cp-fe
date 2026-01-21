import { UserRole, UserStatus } from '@/api/types/users.types';
import { userRoleToText } from '@/utils/user-role-to-text.util';
import { userStatusToText } from '@/utils/user-status-to-text.util';

export const ROLE_OPTIONS = Object.values(UserRole).map((value) => ({
  value,
  label: userRoleToText(value),
}));

export const STATUS_OPTIONS = Object.values(UserStatus).map((value) => ({
  value,
  label: userStatusToText(value),
  disabled: value === UserStatus.Pending,
}));
