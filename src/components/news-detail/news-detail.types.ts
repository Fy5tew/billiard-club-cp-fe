import type { ReactNode } from 'react';

import type { NewsDto } from '@/api/types/news.types';

export type NewsDetailProps = {
  news: NewsDto;
  headerActions?: ReactNode;
  showStatus?: boolean;
  onTagClick?: (tag: string) => void;
};
