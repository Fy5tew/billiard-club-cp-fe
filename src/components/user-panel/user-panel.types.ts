import type { UserResponseBody } from '@/api/types/users.types';
import type { EnumValue } from '@/types/utility.types';

export const UserPanelMode = {
  CurrentUser: 0,
  OtherUser: 1,
} as const;

export type UserPanelMode = EnumValue<typeof UserPanelMode>;

export type UserPanelProps = {
  user: UserResponseBody;
};
