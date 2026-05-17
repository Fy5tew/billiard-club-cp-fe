import type { ReactNode } from 'react';

export type NavbarProps = {
  isCollapsed: boolean;
  onToggleSidebar: () => void;
};

export type NavbarItem = {
  danger?: boolean;
  icon: ReactNode;
  key: string;
  label: string;
  path: string;
  tooltipLabel?: string;
};
