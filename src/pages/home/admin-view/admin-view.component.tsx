import {
  AppstoreOutlined,
  BarChartOutlined,
  CalendarOutlined,
  ReadOutlined,
  SolutionOutlined,
  TeamOutlined,
  TrophyOutlined,
} from '@ant-design/icons';
import { Button, Card, Empty, List, Skeleton, Typography } from 'antd';
import dayjs from 'dayjs';
import { useMemo, type FC, type ReactNode } from 'react';
import { useNavigate } from 'react-router';

import { useBookings } from '@/api/hooks/bookings/bookings.query';
import {
  BookingStatus,
  type FullBookingResponseBody,
} from '@/api/types/booking.types';
import { BookingCard } from '@/components/booking-card';
import { CardGridSkeleton } from '@/components/content-skeletons';
import { PageHeader } from '@/components/page-header';
import { AppRoute } from '@/constants/app-route.constants';
import { useCurrentUserBilliardTablesPermissions } from '@/hooks/current-user-billiard-tables-permissions.hook';
import { useCurrentUserNewsPermissions } from '@/hooks/current-user-news-permissions.hook';
import { useCurrentUserStatisticsPermissions } from '@/hooks/current-user-statistics-permissions.hook';
import { useCurrentUserTournamentsPermissions } from '@/hooks/current-user-tournaments-permissions.hook';
import { useCurrentUserUsersPermissions } from '@/hooks/current-user-users-permissions.hook';
import { isOutdatedBooking } from '@/utils/is-outdated-booking.util';

import styles from './admin-view.styles.module.scss';

const UPCOMING_STATUSES = new Set<BookingStatus>([
  BookingStatus.Confirmed,
  BookingStatus.Paid,
]);
const UPCOMING_LIMIT = 6;

type ShortcutItem = {
  key: string;
  title: string;
  description: string;
  icon: ReactNode;
  route: string;
};

const getDayBounds = () => {
  const now = dayjs().utc(true);

  return {
    now,
    dayStart: now.startOf('day').toISOString(),
    dayEnd: now.endOf('day').toISOString(),
  };
};

const AdminHeroSkeleton: FC = () => {
  return (
    <div className={styles.heroStats}>
      {Array.from({ length: 3 }, (_, index) => (
        <Card key={index} className={styles.metricCard}>
          <Skeleton.Input
            active
            size="small"
            className={styles.skeletonLabel}
          />
          <div className={styles.metricSkeletonValue}>
            <Skeleton.Input
              active
              size="large"
              className={styles.skeletonValue}
            />
          </div>
        </Card>
      ))}
    </div>
  );
};

export const AdminView: FC = () => {
  const navigate = useNavigate();
  const { canViewUsers } = useCurrentUserUsersPermissions();
  const { canViewStatistics } = useCurrentUserStatisticsPermissions();
  const { canViewNews } = useCurrentUserNewsPermissions();
  const { canViewTables } = useCurrentUserBilliardTablesPermissions();
  const { canViewTournamentList } = useCurrentUserTournamentsPermissions();

  const { now, dayStart, dayEnd } = useMemo(() => getDayBounds(), []);
  const todayBookingsQuery = useBookings({
    startDateFrom: dayStart,
    startDateTo: dayEnd,
  });
  const pendingBookingsQuery = useBookings({
    status: BookingStatus.Pending,
  });

  const upcomingBookings = useMemo(
    () =>
      (todayBookingsQuery.data ?? [])
        .filter(
          (booking) =>
            UPCOMING_STATUSES.has(booking.status) &&
            dayjs(booking.endTime).utc().isAfter(now),
        )
        .sort(
          (left, right) =>
            dayjs(left.startTime).utc().valueOf() -
            dayjs(right.startTime).utc().valueOf(),
        ),
    [now, todayBookingsQuery.data],
  );

  const actualPendingBookings = useMemo(
    () =>
      (pendingBookingsQuery.data ?? []).filter(
        (booking) => !isOutdatedBooking(booking),
      ),
    [pendingBookingsQuery.data],
  );
  const isHeroLoading =
    todayBookingsQuery.isPending || pendingBookingsQuery.isPending;

  const shortcuts = useMemo((): ShortcutItem[] => {
    const items: ShortcutItem[] = [
      {
        key: 'bookings',
        title: 'Бронирования',
        description:
          'Список бронирований, фильтры и оперативная обработка заявок',
        icon: <SolutionOutlined />,
        route: AppRoute.BOOKINGS,
      },
    ];

    if (canViewTables) {
      items.push({
        key: 'tables',
        title: 'Столы',
        description:
          'Каталог столов, статусы и быстрый переход к карточкам столов',
        icon: <AppstoreOutlined />,
        route: AppRoute.BILLIARD_TABLES,
      });
    }

    if (canViewUsers) {
      items.push({
        key: 'users',
        title: 'Пользователи',
        description: 'Поиск клиентов, менеджеров и управление доступом',
        icon: <TeamOutlined />,
        route: AppRoute.USERS,
      });
    }

    if (canViewTournamentList) {
      items.push({
        key: 'tournaments',
        title: 'Турниры',
        description:
          'Расписание, регистрации участников и работа с турнирной сеткой',
        icon: <TrophyOutlined />,
        route: AppRoute.TOURNAMENTS,
      });
    }

    if (canViewNews) {
      items.push({
        key: 'news',
        title: 'Новости',
        description: 'Публикации клуба, анонсы и обновление контента',
        icon: <ReadOutlined />,
        route: AppRoute.NEWS,
      });
    }

    if (canViewStatistics) {
      items.push({
        key: 'statistics',
        title: 'Статистика',
        description:
          'Показатели клуба, аналитика и рабочие срезы по бронированиям',
        icon: <BarChartOutlined />,
        route: AppRoute.STATISTICS,
      });
    }

    return items;
  }, [
    canViewNews,
    canViewStatistics,
    canViewTables,
    canViewTournamentList,
    canViewUsers,
  ]);

  const handleOpenBooking = ({ id }: FullBookingResponseBody) => {
    void navigate(AppRoute.BOOKING.replace(':id', id));
  };

  return (
    <div className={styles.shell}>
      <section className={styles.hero}>
        <PageHeader
          eyebrow="Операции"
          title="Панель управления"
          subtitle="Следите за ближайшими бронированиями, переходите к рабочим разделам и быстро запускайте нужные действия"
          actions={
            <Button
              type="primary"
              icon={<CalendarOutlined />}
              onClick={() => void navigate(AppRoute.CREATE_BOOKING)}
            >
              Создать бронирование
            </Button>
          }
        />

        {isHeroLoading ? (
          <AdminHeroSkeleton />
        ) : (
          <div className={styles.heroStats}>
            <Card className={styles.metricCard}>
              <Typography.Text className={styles.metricLabel}>
                Ближайшие бронирования
              </Typography.Text>
              <Typography.Title level={2} className={styles.metricValue}>
                {upcomingBookings.length}
              </Typography.Title>
            </Card>

            <Card className={styles.metricCard}>
              <Typography.Text className={styles.metricLabel}>
                Требуют внимания
              </Typography.Text>
              <Typography.Title level={2} className={styles.metricValue}>
                {actualPendingBookings.length}
              </Typography.Title>
            </Card>

            <Card className={styles.metricCard}>
              <Typography.Text className={styles.metricLabel}>
                Бронирования за сегодня
              </Typography.Text>
              <Typography.Title level={2} className={styles.metricValue}>
                {todayBookingsQuery.data?.length ?? 0}
              </Typography.Title>
            </Card>
          </div>
        )}
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHeading}>
          <Typography.Title level={2} className={styles.sectionTitle}>
            Рабочие разделы
          </Typography.Title>
          <Typography.Paragraph className={styles.sectionSubtitle}>
            Основные разделы, к которым удобно возвращаться в течение дня
          </Typography.Paragraph>
        </div>

        <div className={styles.shortcutsGrid}>
          {shortcuts.map((item) => (
            <Card
              key={item.key}
              hoverable
              className={styles.shortcutCard}
              onClick={() => void navigate(item.route)}
            >
              <div className={styles.shortcutIcon}>{item.icon}</div>
              <Typography.Title level={4} className={styles.shortcutTitle}>
                {item.title}
              </Typography.Title>
              <Typography.Paragraph className={styles.shortcutDescription}>
                {item.description}
              </Typography.Paragraph>
            </Card>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <div className={styles.sectionHeading}>
            <Typography.Title level={2} className={styles.sectionTitle}>
              Ближайшие бронирования
            </Typography.Title>
            <Typography.Paragraph className={styles.sectionSubtitle}>
              Подтверждённые и оплаченные бронирования, которые начнутся в
              ближайшее время
            </Typography.Paragraph>
          </div>
        </div>

        {todayBookingsQuery.isPending ? (
          <CardGridSkeleton
            cardCount={6}
            cardHeight={244}
            grid={{
              gutter: 16,
              xs: 1,
              sm: 1,
              md: 2,
              lg: 2,
              xl: 3,
              xxl: 3,
            }}
          />
        ) : upcomingBookings.length ? (
          <List
            grid={{
              gutter: 16,
              xs: 1,
              sm: 1,
              md: 2,
              lg: 2,
              xl: 3,
              xxl: 3,
            }}
            dataSource={upcomingBookings.slice(0, UPCOMING_LIMIT)}
            renderItem={(booking) => (
              <List.Item>
                <BookingCard booking={booking} onClick={handleOpenBooking} />
              </List.Item>
            )}
          />
        ) : (
          <Card className={styles.emptyCard}>
            <Empty description="На ближайшее время нет подтверждённых или оплаченных бронирований" />
          </Card>
        )}
      </section>
    </div>
  );
};
