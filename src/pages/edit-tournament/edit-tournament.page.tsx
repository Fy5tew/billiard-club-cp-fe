import { Button, Card, Spin, notification } from 'antd';
import type { AxiosError } from 'axios';
import dayjs from 'dayjs';
import type { FC } from 'react';
import { Navigate, useNavigate, useParams } from 'react-router';

import { useTournamentById } from '@/api/hooks/tournaments/tournament-by-id.query';
import { useUpdateTournamentById } from '@/api/hooks/tournaments/update-tournament-by-id.mutation';
import { Loader } from '@/components/loader';
import { PageHeader } from '@/components/page-header';
import {
  TournamentForm,
  TournamentFormMode,
  type TournamentFormSchema,
} from '@/components/tournament-form';
import { AppRoute } from '@/constants/app-route.constants';

import styles from './edit-tournament.styles.module.scss';

export const EditTournamentPage: FC = () => {
  const navigate = useNavigate();
  const { id = '' } = useParams();
  const { data: tournament, isPending, isError } = useTournamentById(id);
  const { mutateAsync: updateTournament, isPending: isUpdating } =
    useUpdateTournamentById(id);

  const handleSubmit = async (data: TournamentFormSchema) => {
    try {
      const nextTournament = await updateTournament(data);
      notification.success({ message: 'Турнир успешно обновлён' });
      void navigate(AppRoute.TOURNAMENT.replace(':id', nextTournament.id));
    } catch (error) {
      const axiosError = error as AxiosError<{ message?: string }>;

      notification.error({
        message: 'Не удалось обновить турнир',
        description:
          axiosError.response?.data?.message ?? 'Попробуйте ещё раз позже',
      });
    }
  };

  if (isPending) {
    return <Loader />;
  }

  if (isError || !tournament) {
    return <Navigate to={AppRoute.NOT_FOUND} />;
  }

  const handleCancel = () => {
    void navigate(AppRoute.TOURNAMENT.replace(':id', tournament.id));
  };

  return (
    <div className={styles.page}>
      <Card className={styles.panel} classNames={{ body: styles.panelBody }}>
        <div className={styles.content}>
          <PageHeader
            eyebrow="События"
            title="Редактирование турнира"
            subtitle="Параметры, правила и сроки турнира"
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

          <Spin spinning={isUpdating} className={styles.spinWrapper}>
            <div className={styles.formWrapper}>
              <TournamentForm
                formId="tournamentForm"
                hideActions
                mode={TournamentFormMode.Edit}
                defaultValues={{
                  title: tournament.title,
                  description: tournament.description ?? '',
                  startAt: dayjs(tournament.startAt),
                  endAt: dayjs(tournament.endAt),
                  registrationDeadline: dayjs(tournament.registrationDeadline),
                  maxParticipants: tournament.maxParticipants,
                  entryFee: tournament.entryFee,
                  format: tournament.format ?? '',
                  rules: tournament.rules ?? '',
                  prizeDescription: tournament.prizeDescription ?? '',
                }}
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
