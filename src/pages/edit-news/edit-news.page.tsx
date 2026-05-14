import { notification } from 'antd';
import type { AxiosError } from 'axios';
import type { FC } from 'react';
import { Navigate, useNavigate, useParams } from 'react-router';

import { useDeleteNewsCover } from '@/api/hooks/news/delete-news-cover.mutation';
import { useManageNewsById } from '@/api/hooks/news/manage-news-by-id.query';
import { useManageNewsTags } from '@/api/hooks/news/manage-news-tags.query';
import { useUpdateNewsCover } from '@/api/hooks/news/update-news-cover.mutation';
import { useUpdateNews } from '@/api/hooks/news/update-news.mutation';
import { NewsStatus } from '@/api/types/news.types';
import { Loader } from '@/components/loader';
import { NewsCoverUpload } from '@/components/news-cover-upload';
import { NewsForm, type NewsFormSchema } from '@/components/news-form';
import { NewsFormPage } from '@/components/news-form-page';
import { AppRoute } from '@/constants/app-route.constants';

export const EditNewsPage: FC = () => {
  const navigate = useNavigate();
  const { id = '' } = useParams();
  const { data: news, isPending, isError } = useManageNewsById(id);
  const manageTagsQuery = useManageNewsTags();
  const updateNewsMutation = useUpdateNews(id);
  const updateCoverMutation = useUpdateNewsCover(id);
  const deleteCoverMutation = useDeleteNewsCover(id);
  const isUpdating =
    updateNewsMutation.isPending ||
    updateCoverMutation.isPending ||
    deleteCoverMutation.isPending;

  const handleMutationError = (
    error: unknown,
    message = 'Не удалось выполнить действие',
  ) => {
    const axiosError = error as AxiosError<{ message?: string }>;

    notification.error({
      message,
      description:
        axiosError.response?.data?.message ?? 'Попробуйте ещё раз позже',
    });
  };

  const handleSubmit = async (data: NewsFormSchema) => {
    try {
      const nextNews = await updateNewsMutation.mutateAsync(data);
      notification.success({ message: 'Новость обновлена' });
      void navigate(AppRoute.NEWS_ITEM.replace(':id', nextNews.id));
    } catch (error) {
      handleMutationError(error, 'Не удалось обновить новость');
    }
  };

  const handleCoverUpload = async (file: File) => {
    try {
      await updateCoverMutation.mutateAsync(file);
      notification.success({ message: 'Обложка обновлена' });
    } catch (error) {
      handleMutationError(error, 'Не удалось обновить обложку');
    }
  };

  const handleCoverDelete = async () => {
    try {
      await deleteCoverMutation.mutateAsync();
      notification.success({ message: 'Обложка удалена' });
    } catch (error) {
      handleMutationError(error, 'Не удалось удалить обложку');
    }
  };

  if (isPending) {
    return <Loader />;
  }

  if (isError || !news) {
    return <Navigate to={AppRoute.NOT_FOUND} />;
  }

  if (news.status !== NewsStatus.Draft) {
    return <Navigate to={AppRoute.NEWS_ITEM.replace(':id', news.id)} />;
  }

  const handleCancel = () => {
    void navigate(AppRoute.NEWS_ITEM.replace(':id', news.id));
  };

  return (
    <NewsFormPage
      title="Редактирование новости"
      formId="newsForm"
      submitText="Сохранить"
      isSubmitDisabled={isUpdating}
      isSpinning={isUpdating}
      onCancel={handleCancel}
    >
      <NewsForm
        formId="newsForm"
        hideActions
        availableTags={manageTagsQuery.data}
        defaultValues={{
          title: news.title,
          summary: news.summary,
          tags: news.tags,
          content: news.content,
        }}
        coverUpload={
          <NewsCoverUpload
            coverImageUrl={news.coverImageUrl}
            isPending={isUpdating}
            onUpload={handleCoverUpload}
            onDelete={handleCoverDelete}
          />
        }
        isTagsLoading={manageTagsQuery.isFetching}
        submitText="Сохранить"
        onSubmit={handleSubmit}
        onCancel={handleCancel}
      />
    </NewsFormPage>
  );
};
