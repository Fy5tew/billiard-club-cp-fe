import type { ReactNode } from 'react';

import type { NewsDto } from '@/api/types/news.types';

export type NewsCardProps = {
  news: NewsDto;
  actions?: ReactNode;
  showStatus?: boolean;
  onClick?: (news: NewsDto) => void;
};
