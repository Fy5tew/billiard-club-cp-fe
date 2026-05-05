import { SIDEBAR_COLLAPSED_STORAGE_KEY } from './app.constants';

export const getStoredSidebarCollapsed = (): boolean => {
  try {
    const storedValue = localStorage.getItem(SIDEBAR_COLLAPSED_STORAGE_KEY);

    return storedValue === 'true';
  } catch {
    return false;
  }
};

export const setStoredSidebarCollapsed = (isCollapsed: boolean): void => {
  try {
    localStorage.setItem(SIDEBAR_COLLAPSED_STORAGE_KEY, String(isCollapsed));
  } catch {
    return;
  }
};
