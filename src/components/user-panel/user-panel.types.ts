import type { UserResponseBody } from '@/api/types/users.types';

export type UserPanelProps = {
  user: UserResponseBody;
  title: string;
  canEdit: boolean;
  canDelete: boolean;
  onEdit: () => void;
  onDelete: () => void;
};
