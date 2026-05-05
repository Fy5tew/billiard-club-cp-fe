import type { ReactNode } from 'react';

export type NavbarProps = {
  isCollapsed: boolean;
};

export type NavbarItem = {
  icon: ReactNode;
  key: string;
  label: string;
  path: string;
};
