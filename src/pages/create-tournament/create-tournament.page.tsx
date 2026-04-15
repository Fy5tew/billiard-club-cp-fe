import { Card, Spin, Typography, notification } from 'antd';
import type { AxiosError } from 'axios';
import type { FC } from 'react';
import { useNavigate } from 'react-router';

import { useCreateTournament } from '@/api/hooks/tournaments/create-tournament.mutation';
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

  return (
    <Card className={styles.panel} styles={{ body: { width: '100%' } }}>
      <Typography.Title level={2}>Создание турнира</Typography.Title>
      <Spin spinning={isPending}>
        <TournamentForm
          mode={TournamentFormMode.Create}
          onSubmit={handleSubmit}
          onCancel={() => navigate(AppRoute.TOURNAMENTS)}
        />
      </Spin>
    </Card>
  );
};
