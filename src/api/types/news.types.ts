import type { EnumValue } from '@/types/utility.types';

export type NewsId = string;
export type TiptapJsonContent = Record<string, unknown>;

export const NewsStatus = {
  Draft: 'Draft',
  Review: 'Review',
  Published: 'Published',
} as const;

export type NewsStatus = EnumValue<typeof NewsStatus>;

export type NewsDto = {
  id: NewsId;
  title: string;
  summary: string;
  content: TiptapJsonContent;
  status: NewsStatus;
  tags: string[];
  coverImageUrl: string | null;
  authorId: string;
  publishedAt: string | null;
  createdAt: string;
  updatedAt: string;
};

export type PublicNewsQueryParams = Partial<{
  search: string;
  tags: string[];
}>;

export type ManageNewsQueryParams = PublicNewsQueryParams &
  Partial<{
    status: NewsStatus;
  }>;

export type CreateNewsDto = Pick<
  NewsDto,
  'title' | 'summary' | 'content' | 'tags'
>;

export type UpdateNewsDto = Partial<CreateNewsDto>;

export type UpdateNewsStatusDto = {
  status: NewsStatus;
};
