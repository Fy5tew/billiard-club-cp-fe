import { NewsStatus } from '@/api/types/news.types';

export const newsStatusToColor = (status: NewsStatus): string => {
  const colors: Record<NewsStatus, string> = {
    [NewsStatus.Draft]: 'default',
    [NewsStatus.Review]: 'gold',
    [NewsStatus.Published]: 'green',
  };

  return colors[status];
};
