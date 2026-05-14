import type { NewsStatus } from '@/api/types/news.types';

export type NewsFiltersState = {
  status: NewsStatus;
  search?: string;
  tags: string[];
};
