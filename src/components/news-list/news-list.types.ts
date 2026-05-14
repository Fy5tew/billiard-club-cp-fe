import type { ReactNode } from 'react';

import type { NewsDto } from '@/api/types/news.types';

export type NewsListProps = {
  news: NewsDto[];
  emptyText: string;
  isLoading?: boolean;
  showStatus?: boolean;
  renderActions?: (news: NewsDto) => ReactNode;
  onNewsClick: (news: NewsDto) => void;
};
