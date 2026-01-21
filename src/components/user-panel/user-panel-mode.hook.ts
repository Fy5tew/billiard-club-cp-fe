import { useCurrentUser } from '@/api/hooks/users/current-user.query';
import type { UserResponseBody } from '@/api/types/users.types';
import { useCurrentUserUsersPermissions } from '@/hooks/current-user-users-permissions.hook';

import { UserPanelMode } from './user-panel.types';

type UseUserPanelModeData = {
  mode: UserPanelMode;
  canEdit: boolean;
  canDelete: boolean;
};

export const useUserPanelMode = (
  user: UserResponseBody,
): UseUserPanelModeData => {
  const { data: currentUser } = useCurrentUser();
  const { canEditProfile, canDeleteProfile, canEditUser, canDeleteUser } =
    useCurrentUserUsersPermissions();

  if (currentUser?.id === user.id) {
    return {
      mode: UserPanelMode.CurrentUser,
      canEdit: canEditProfile,
      canDelete: canDeleteProfile,
    };
  }

  return {
    mode: UserPanelMode.OtherUser,
    canEdit: canEditUser,
    canDelete: canDeleteUser,
  };
};
