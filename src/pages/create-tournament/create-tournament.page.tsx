import { Button, Card, Spin, notification } from 'antd';
import type { AxiosError } from 'axios';
import type { FC } from 'react';
import { useNavigate } from 'react-router';

import { useCreateTournament } from '@/api/hooks/tournaments/create-tournament.mutation';
import { PageHeader } from '@/components/page-header';
import {
  TournamentForm,
  TournamentFormMode,
  type TournamentFormSchema,
} from '@/components/tournament-form';
import { AppRoute } from '@/constants/app-route.constants';

import styles from './create-tournament.styles.module.scss';

export const CreateTournamentPage: FC = () => {
  const navigate = useNavigate();
  const { mutateAsync: createTournament, isPending } = useCreateTournament();

  const handleSubmit = async (data: TournamentFormSchema) => {
    try {
      const tournament = await createTournament(data);
      notification.success({ message: 'Турнир успешно создан' });
      void navigate(AppRoute.TOURNAMENT.replace(':id', tournament.id));
    } catch (error) {
      const axiosError = error as AxiosError<{ message?: string }>;

      notification.error({
        message: 'Не удалось создать турнир',
        description:
          axiosError.response?.data?.message ?? 'Попробуйте ещё раз позже',
      });
    }
  };

  const handleCancel = () => {
    void navigate(AppRoute.TOURNAMENTS);
  };

  return (
    <div className={styles.page}>
      <Card className={styles.panel} classNames={{ body: styles.panelBody }}>
        <div className={styles.content}>
          <PageHeader
            eyebrow="События"
            title="Создание турнира"
            subtitle="Параметры, правила и сроки нового турнира"
            actions={
              <>
                <Button
                  danger
                  type="default"
                  htmlType="button"
                  onClick={handleCancel}
                  className={styles.cancelButton}
                >
                  Отменить
                </Button>
                <Button
                  type="primary"
                  htmlType="submit"
                  form="tournamentForm"
                  className={styles.submitButton}
                >
                  Сохранить
                </Button>
              </>
            }
          />

          <Spin spinning={isPending} className={styles.spinWrapper}>
            <div className={styles.formWrapper}>
              <TournamentForm
                formId="tournamentForm"
                hideActions
                mode={TournamentFormMode.Create}
                onSubmit={handleSubmit}
                onCancel={handleCancel}
              />
            </div>
          </Spin>
        </div>
      </Card>
    </div>
  );
};
