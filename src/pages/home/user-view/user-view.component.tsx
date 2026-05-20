import {
  CalendarOutlined,
  NotificationOutlined,
  ReadOutlined,
  TrophyOutlined,
} from '@ant-design/icons';
import { Button, Card, Empty, Flex, Skeleton, Typography } from 'antd';
import dayjs from 'dayjs';
import { useMemo, type FC } from 'react';
import { useNavigate } from 'react-router';

import { useMyBookings } from '@/api/hooks/bookings/my-bookings.query';
import { useMyTournamentRegistrations } from '@/api/hooks/tournaments/my-tournament-registrations.query';
import { useCurrentUser } from '@/api/hooks/users/current-user.query';
import type { FullBookingResponseBody } from '@/api/types/booking.types';
import {
  TournamentRegistrationStatus,
  type TournamentRegistrationDto,
} from '@/api/types/tournaments.types';
import { BookingHistoryCard } from '@/components/booking-history-card';
import { RowsSkeleton } from '@/components/content-skeletons';
import { PageHeader } from '@/components/page-header';
import { TournamentHistoryCard } from '@/components/tournament-history-card';
import { UserAvatar } from '@/components/user-avatar';
import { AppRoute } from '@/constants/app-route.constants';

import styles from './user-view.styles.module.scss';

const PREVIEW_LIMIT = 3;
const ACTIVE_REGISTRATION_STATUSES = new Set<TournamentRegistrationStatus>([
  TournamentRegistrationStatus.Pending,
  TournamentRegistrationStatus.Approved,
]);

const getUpcomingBookings = (bookings: FullBookingResponseBody[]) => {
  const now = dayjs();

  return [...bookings]
    .filter((booking) => dayjs(booking.endTime).utc().isAfter(now))
    .sort(
      (left, right) =>
        dayjs(left.startTime).utc().valueOf() -
        dayjs(right.startTime).utc().valueOf(),
    );
};

const getActiveRegistrations = (registrations: TournamentRegistrationDto[]) => {
  return [...registrations]
    .filter((registration) =>
      ACTIVE_REGISTRATION_STATUSES.has(registration.status),
    )
    .sort(
      (left, right) =>
        dayjs(right.createdAt).valueOf() - dayjs(left.createdAt).valueOf(),
    );
};

const shortcuts = [
  {
    key: 'bookings',
    title: 'Мои бронирования',
    description:
      'Проверяйте ближайшие визиты, статусы и историю бронирований в одном разделе',
    icon: <CalendarOutlined />,
    route: AppRoute.MY_BOOKINGS,
  },
  {
    key: 'tables',
    title: 'Столы',
    description:
      'Открывайте каталог столов, сравнивайте варианты и переходите к созданию бронирования',
    icon: <ReadOutlined />,
    route: AppRoute.BILLIARD_TABLES,
  },
  {
    key: 'tournaments',
    title: 'Турниры',
    description:
      'Следите за текущими заявками, турнирной сеткой и расписанием ближайших встреч',
    icon: <TrophyOutlined />,
    route: AppRoute.TOURNAMENTS,
  },
  {
    key: 'news',
    title: 'Новости клуба',
    description: 'Читайте анонсы, обновления расписания и важные новости клуба',
    icon: <NotificationOutlined />,
    route: AppRoute.NEWS,
  },
];

const UserHeroSkeleton: FC = () => {
  return (
    <div className={styles.heroGrid}>
      <Card className={styles.accountCard}>
        <div className={styles.accountBody}>
          <div className={styles.accountIdentity}>
            <Skeleton.Avatar active size={72} shape="circle" />
            <div className={styles.accountMain}>
              <Skeleton.Input
                active
                size="small"
                className={styles.skeletonLabel}
              />
              <Skeleton.Input active size="large" block />
              <Skeleton.Input
                active
                size="small"
                className={styles.skeletonMeta}
              />
            </div>
          </div>
        </div>
      </Card>

      {Array.from({ length: 2 }, (_, index) => (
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

export const UserView: FC = () => {
  const navigate = useNavigate();
  const { data: currentUser } = useCurrentUser();
  const bookingsQuery = useMyBookings();
  const registrationsQuery = useMyTournamentRegistrations();

  const upcomingBookings = useMemo(
    () => getUpcomingBookings(bookingsQuery.data ?? []),
    [bookingsQuery.data],
  );
  const activeRegistrations = useMemo(
    () => getActiveRegistrations(registrationsQuery.data ?? []),
    [registrationsQuery.data],
  );

  const fullName =
    [currentUser?.name, currentUser?.surname].filter(Boolean).join(' ') ||
    currentUser?.email ||
    'Гость клуба';
  const isHeroLoading = bookingsQuery.isPending || registrationsQuery.isPending;

  const handleOpenBooking = ({ id }: FullBookingResponseBody) => {
    void navigate(AppRoute.BOOKING.replace(':id', id));
  };

  const handleOpenRegistration = (registration: TournamentRegistrationDto) => {
    void navigate(
      AppRoute.TOURNAMENT.replace(':id', registration.tournamentId),
    );
  };

  return (
    <div className={styles.shell}>
      <section className={styles.hero}>
        <PageHeader
          eyebrow="Главная"
          title={`Добро пожаловать, ${currentUser?.name ?? 'игрок'}`}
          subtitle="Здесь собраны ближайшие бронирования, актуальные заявки на турниры и быстрые переходы к основным разделам"
        />

        {isHeroLoading ? (
          <UserHeroSkeleton />
        ) : (
          <div className={styles.heroGrid}>
            <Card
              hoverable
              className={styles.accountCard}
              onClick={() => void navigate(AppRoute.PROFILE)}
            >
              <div className={styles.accountBody}>
                <div className={styles.accountIdentity}>
                  <UserAvatar
                    size={72}
                    src={currentUser?.photoUrl}
                    name={currentUser?.name}
                    surname={currentUser?.surname}
                  />

                  <div className={styles.accountMain}>
                    <Typography.Text className={styles.accountLabel}>
                      Аккаунт
                    </Typography.Text>
                    <Typography.Title level={4} className={styles.accountName}>
                      {fullName}
                    </Typography.Title>
                    {currentUser?.email ? (
                      <Typography.Text className={styles.accountMeta}>
                        {currentUser.email}
                      </Typography.Text>
                    ) : null}
                  </div>
                </div>
              </div>
            </Card>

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
                Актуальные заявки на турниры
              </Typography.Text>
              <Typography.Title level={2} className={styles.metricValue}>
                {activeRegistrations.length}
              </Typography.Title>
            </Card>
          </div>
        )}
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHeading}>
          <Typography.Title level={2} className={styles.sectionTitle}>
            Навигация
          </Typography.Title>
          <Typography.Paragraph className={styles.sectionSubtitle}>
            Открывайте нужные разделы без лишнего поиска по меню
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
              Проверяйте ближайшие визиты и переходите к истории всех
              бронирований
            </Typography.Paragraph>
          </div>

          <div className={styles.sectionActions}>
            <Button onClick={() => void navigate(AppRoute.MY_BOOKINGS)}>
              История бронирований
            </Button>
            <Button
              type="primary"
              onClick={() => void navigate(AppRoute.CREATE_BOOKING)}
            >
              Забронировать стол
            </Button>
          </div>
        </div>

        {bookingsQuery.isPending ? (
          <RowsSkeleton rowCount={3} />
        ) : upcomingBookings.length ? (
          <Flex vertical gap={16}>
            {upcomingBookings.slice(0, PREVIEW_LIMIT).map((booking) => (
              <BookingHistoryCard
                key={booking.id}
                booking={booking}
                onOpen={handleOpenBooking}
              />
            ))}
          </Flex>
        ) : (
          <Card className={styles.emptyCard}>
            <Empty description="У вас пока нет ближайших бронирований" />
          </Card>
        )}
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <div className={styles.sectionHeading}>
            <Typography.Title level={2} className={styles.sectionTitle}>
              Актуальные заявки на турниры
            </Typography.Title>
            <Typography.Paragraph className={styles.sectionSubtitle}>
              Следите за подтверждением заявок и переходите к истории участия
            </Typography.Paragraph>
          </div>

          <Button
            onClick={() => void navigate(AppRoute.MY_TOURNAMENT_REGISTRATIONS)}
          >
            История участия
          </Button>
        </div>

        {registrationsQuery.isPending ? (
          <RowsSkeleton rowCount={3} />
        ) : activeRegistrations.length ? (
          <Flex vertical gap={16}>
            {activeRegistrations.slice(0, PREVIEW_LIMIT).map((registration) => (
              <TournamentHistoryCard
                key={registration.id}
                registration={registration}
                tournament={registration.tournament ?? null}
                onOpen={handleOpenRegistration}
              />
            ))}
          </Flex>
        ) : (
          <Card className={styles.emptyCard}>
            <Empty description="Сейчас у вас нет актуальных заявок на турниры" />
          </Card>
        )}
      </section>
    </div>
  );
};
