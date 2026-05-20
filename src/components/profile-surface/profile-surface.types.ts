import type { ReactNode } from 'react';

import type { UserResponseBody } from '@/api/types/users.types';

export type ProfileSurfaceProps = {
  eyebrow: string;
  title: string;
  subtitle?: string;
  user?: UserResponseBody | null;
  isLoading?: boolean;
  canEdit?: boolean;
  canDelete?: boolean;
  editTooltip?: string;
  deleteTooltip?: string;
  onEdit?: () => void;
  onDelete?: () => void;
  children?: ReactNode;
};

export type ProfileSurfaceSectionProps = {
  title: string;
  action?: ReactNode;
  isLoading?: boolean;
  loadingFallback?: ReactNode;
  isEmpty?: boolean;
  emptyFallback?: ReactNode;
  children?: ReactNode;
};
