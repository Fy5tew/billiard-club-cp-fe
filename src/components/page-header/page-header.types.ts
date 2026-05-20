import type { ReactNode } from 'react';

export type PageHeaderProps = {
  eyebrow: string;
  title: string;
  subtitle?: ReactNode;
  actions?: ReactNode;
  align?: 'start' | 'center';
  compact?: boolean;
};
