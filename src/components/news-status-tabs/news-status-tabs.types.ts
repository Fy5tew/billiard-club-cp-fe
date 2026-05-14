import type { NewsStatus } from '@/api/types/news.types';

export type NewsStatusTabsProps = {
  value: NewsStatus;
  onChange: (status: NewsStatus) => void;
};
