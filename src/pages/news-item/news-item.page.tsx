import { notification } from 'antd';
import type { AxiosError } from 'axios';
import type { FC } from 'react';
import { Navigate, useNavigate, useParams } from 'react-router';

import { useDeleteNews } from '@/api/hooks/news/delete-news.mutation';
import { useManageNewsById } from '@/api/hooks/news/manage-news-by-id.query';
import { usePublicNewsById } from '@/api/hooks/news/public-news-by-id.query';
import { useUpdateNewsStatus } from '@/api/hooks/news/update-news-status.mutation';
import { NewsStatus, type NewsDto } from '@/api/types/news.types';
import { NewsDetailSkeleton } from '@/components/content-skeletons';
import { NewsDetail } from '@/components/news-detail';
import { NewsStatusActions } from '@/components/news-status-actions';
import { AppRoute } from '@/constants/app-route.constants';
import { useCurrentUserNewsPermissions } from '@/hooks/current-user-news-permissions.hook';

import { buildNewsListPathByTag } from '../news/news.utils';

export const NewsItemPage: FC = () => {
  const navigate = useNavigate();
  const { id = '' } = useParams();
  const { canManageNews, isRoleResolved } = useCurrentUserNewsPermissions();

  const publicNewsQuery = usePublicNewsById(
    id,
    isRoleResolved && !canManageNews,
  );
  const manageNewsQuery = useManageNewsById(
    id,
    isRoleResolved && canManageNews,
  );
  const updateStatusMutation = useUpdateNewsStatus();
  const deleteNewsMutation = useDeleteNews();
  const newsQuery = canManageNews ? manageNewsQuery : publicNewsQuery;
  const news = newsQuery.data;

  if (!isRoleResolved || newsQuery.isPending) {
    return <NewsDetailSkeleton showStatus={canManageNews} />;
  }

  if (newsQuery.isError || !news) {
    return <Navigate to={AppRoute.NOT_FOUND} />;
  }

  const handleTagClick = (tag: string) => {
    void navigate(
      buildNewsListPathByTag(tag, canManageNews ? news.status : undefined),
    );
  };

  if (!canManageNews) {
    return <NewsDetail news={news} onTagClick={handleTagClick} />;
  }

  const handleMutationError = (error: unknown) => {
    const axiosError = error as AxiosError<{ message?: string }>;

    notification.error({
      message: 'Не удалось выполнить действие',
      description:
        axiosError.response?.data?.message ?? 'Попробуйте ещё раз позже',
    });
  };

  const updateStatus = async (
    item: NewsDto,
    status: NewsStatus,
    successMessage: string,
  ) => {
    try {
      await updateStatusMutation.mutateAsync({ id: item.id, status });
      notification.success({ message: successMessage });
    } catch (error) {
      handleMutationError(error);
    }
  };

  const handleDelete = async (item: NewsDto) => {
    try {
      await deleteNewsMutation.mutateAsync(item.id);
      notification.success({ message: 'Новость удалена' });
      void navigate(AppRoute.NEWS, { replace: true });
    } catch (error) {
      handleMutationError(error);
    }
  };

  const headerActions = (
    <NewsStatusActions
      news={news}
      isPending={updateStatusMutation.isPending || deleteNewsMutation.isPending}
      onEdit={(item) => {
        void navigate(AppRoute.EDIT_NEWS.replace(':id', item.id));
      }}
      onDelete={handleDelete}
      onSendToReview={(item) =>
        void updateStatus(
          item,
          NewsStatus.Review,
          'Новость отправлена на ревью',
        )
      }
      onReturnToDraft={(item) =>
        void updateStatus(
          item,
          NewsStatus.Draft,
          'Новость возвращена в черновики',
        )
      }
      onPublish={(item) =>
        void updateStatus(item, NewsStatus.Published, 'Новость опубликована')
      }
      onUnpublish={(item) =>
        void updateStatus(item, NewsStatus.Draft, 'Новость снята с публикации')
      }
    />
  );

  return (
    <NewsDetail
      news={news}
      headerActions={headerActions}
      showStatus
      onTagClick={handleTagClick}
    />
  );
};
