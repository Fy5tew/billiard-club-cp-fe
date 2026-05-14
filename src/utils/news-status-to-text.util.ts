import { NewsStatus } from '@/api/types/news.types';

export const newsStatusToText = (status: NewsStatus): string => {
  const labels: Record<NewsStatus, string> = {
    [NewsStatus.Draft]: 'Черновик',
    [NewsStatus.Review]: 'Ревью',
    [NewsStatus.Published]: 'Опубликована',
  };

  return labels[status];
};
