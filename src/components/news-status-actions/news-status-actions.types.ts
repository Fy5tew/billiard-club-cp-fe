import type { NewsDto } from '@/api/types/news.types';

export type NewsStatusActionsProps = {
  news: NewsDto;
  isPending?: boolean;
  onEdit?: (news: NewsDto) => void;
  onDelete?: (news: NewsDto) => void;
  onSendToReview?: (news: NewsDto) => void;
  onReturnToDraft?: (news: NewsDto) => void;
  onPublish?: (news: NewsDto) => void;
  onUnpublish?: (news: NewsDto) => void;
};
