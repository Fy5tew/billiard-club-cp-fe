import type { UserResponseBody, UserRole } from '@/api/types/users.types';
import { AppRoute } from '@/constants/app-route.constants';

type IsAvailableRouteOptions = {
  guestOnly?: boolean;
  allowGuest?: boolean;
  allowedRole?: UserRole;
  currentUser: UserResponseBody | undefined;
};

type IsAvailableRouteData =
  | {
      isAvailable: false;
      fallbackRoute: AppRoute;
    }
  | {
      isAvailable: true;
      fallbackRoute?: undefined;
    };

export const isAvailableRoute = ({
  guestOnly,
  allowGuest,
  allowedRole,
  currentUser,
}: IsAvailableRouteOptions): IsAvailableRouteData => {
  const isLoggedIn = !!currentUser;

  if (guestOnly) {
    if (!isLoggedIn) {
      return { isAvailable: true };
    }
    return { isAvailable: false, fallbackRoute: AppRoute.HOME };
  }
  if (allowGuest) {
    return { isAvailable: true };
  }
  if (!isLoggedIn) {
    return { isAvailable: false, fallbackRoute: AppRoute.LOGIN };
  }
  if (allowedRole) {
    if (currentUser.role >= allowedRole) {
      return { isAvailable: true };
    }
    return { isAvailable: false, fallbackRoute: AppRoute.NOT_FOUND };
  }
  return { isAvailable: true };
};
