import { notification } from 'antd';
import type { AxiosError } from 'axios';
import type { FC } from 'react';
import { useNavigate } from 'react-router';

import { useCreateNews } from '@/api/hooks/news/create-news.mutation';
import { useManageNewsTags } from '@/api/hooks/news/manage-news-tags.query';
import { NewsForm, type NewsFormSchema } from '@/components/news-form';
import { NewsFormPage } from '@/components/news-form-page';
import { AppRoute } from '@/constants/app-route.constants';

export const CreateNewsPage: FC = () => {
  const navigate = useNavigate();
  const createNewsMutation = useCreateNews();
  const manageTagsQuery = useManageNewsTags();

  const handleSubmit = async (data: NewsFormSchema) => {
    try {
      const news = await createNewsMutation.mutateAsync(data);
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
      title="Создать новость"
      formId="newsForm"
      submitText="Сохранить"
      isSubmitDisabled={createNewsMutation.isPending}
      isSpinning={createNewsMutation.isPending}
      onCancel={handleCancel}
    >
      <NewsForm
        formId="newsForm"
        hideActions
        availableTags={manageTagsQuery.data}
        isTagsLoading={manageTagsQuery.isFetching}
        submitText="Сохранить"
        onSubmit={handleSubmit}
        onCancel={handleCancel}
      />
    </NewsFormPage>
  );
};
