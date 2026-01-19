type IsAvailableRouteOptions = {
  isLoggedIn?: boolean;
  allowGuest?: boolean;
  guestOnly?: boolean;
};

export const isAvailableRoute = ({
  isLoggedIn,
  allowGuest,
  guestOnly,
}: IsAvailableRouteOptions): boolean => {
  if (guestOnly) {
    return !isLoggedIn;
  }
  if (allowGuest) {
    return true;
  }
  if (!isLoggedIn) {
    return false;
  }
  return true;
};
