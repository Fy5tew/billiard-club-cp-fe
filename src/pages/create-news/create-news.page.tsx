import { useQueryClient } from '@tanstack/react-query';
import { notification } from 'antd';
import type { AxiosError } from 'axios';
import { useState, type FC } from 'react';
import { useNavigate } from 'react-router';

import { useApi } from '@/api/contexts/api';
import { useCreateNews } from '@/api/hooks/news/create-news.mutation';
import { useManageNewsTags } from '@/api/hooks/news/manage-news-tags.query';
import { NewsForm, type NewsFormSchema } from '@/components/news-form';
import { NewsFormPage } from '@/components/news-form-page';
import { AppRoute } from '@/constants/app-route.constants';

export const CreateNewsPage: FC = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { newsService } = useApi();
  const createNewsMutation = useCreateNews();
  const manageTagsQuery = useManageNewsTags();
  const [isEditorExpanded, setIsEditorExpanded] = useState(false);

  const handleSubmit = async (data: NewsFormSchema) => {
    try {
      const { coverImage, ...newsData } = data;
      const news = await createNewsMutation.mutateAsync(newsData);

      if (coverImage instanceof File) {
        await newsService.updateCover(news.id, coverImage);
        await queryClient.refetchQueries({ queryKey: ['news'] });
        await queryClient.refetchQueries({
          queryKey: ['news', 'manage', news.id],
        });
      }

      notification.success({ message: 'Новость создана' });
      void navigate(AppRoute.NEWS_ITEM.replace(':id', news.id));
    } catch (error) {
      const axiosError = error as AxiosError<{ message?: string }>;

      notification.error({
        message: 'Не удалось создать новость',
        description:
          axiosError.response?.data?.message ?? 'Попробуйте ещё раз позже',
      });
    }
  };

  const handleCancel = () => {
    void navigate(AppRoute.NEWS);
  };

  return (
    <NewsFormPage
      eyebrow="Инфоцентр"
      title="Создание новости"
      subtitle="Текст, теги и статус новой публикации"
      formId="newsForm"
      submitText="Сохранить"
      isEditorExpanded={isEditorExpanded}
      isSubmitDisabled={createNewsMutation.isPending}
      isSpinning={createNewsMutation.isPending}
      onCancel={handleCancel}
    >
      <NewsForm
        formId="newsForm"
        hideActions
        availableTags={manageTagsQuery.data}
        isTagsLoading={manageTagsQuery.isFetching}
        onEditorExpandedChange={setIsEditorExpanded}
        submitText="Сохранить"
        onSubmit={handleSubmit}
        onCancel={handleCancel}
      />
    </NewsFormPage>
  );
};
