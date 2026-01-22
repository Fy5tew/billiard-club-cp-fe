import {
  ClockCircleTwoTone,
  DollarTwoTone,
  InfoCircleTwoTone,
  TagTwoTone,
  CalendarTwoTone,
  FileTextTwoTone,
  UserOutlined,
} from '@ant-design/icons';
import {
  Card,
  Flex,
  Space,
  Tag,
  theme,
  Typography,
  Avatar,
  Divider,
} from 'antd';
import dayjs from 'dayjs';
import type { FC } from 'react';
import { Navigate, useNavigate, useParams } from 'react-router';

import { useBookingById } from '@/api/hooks/bookings/booking-by-id.query';
import { Loader } from '@/components/loader';
import { AppRoute } from '@/constants/app-route.constants';
import { PRICE_SYMBOL } from '@/constants/content.constants';
import { bookingStatusToColor } from '@/utils/booking-status-to-color.util';
import { bookingStatusToText } from '@/utils/booking-status-to-text.util';

import styles from './booking.styles.module.scss';

export const BookingPage: FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { token } = theme.useToken();

  const { data: booking, isPending, isError } = useBookingById(id ?? '');

  if (isPending) return <Loader />;
  if (isError) return <h1>Something went wrong</h1>;
  if (!booking) return <Navigate to={AppRoute.NOT_FOUND} />;

  const { user, billiardTable, status, startTime, endTime, totalCost } =
    booking;
  const start = dayjs(startTime);
  const end = dayjs(endTime);

  const handleUserClick = () => {
    if (user?.id) {
      // Предполагаю, что роут юзера выглядит так, поправь если USER_PROFILE или иначе
      void navigate(AppRoute.USER.replace(':id', user.id));
    }
  };

  return (
    <Card className={styles.panel}>
      <Flex vertical gap="large">
        <Flex justify="space-between" align="center">
          <Space align="center">
            <Typography.Title style={{ margin: 0 }}>
              Детали бронирования
            </Typography.Title>
          </Space>
          <Tag
            color={bookingStatusToColor(status)}
            style={{ fontSize: '14px', padding: '4px 12px' }}
          >
            {bookingStatusToText(status)}
          </Tag>
        </Flex>

        <Divider style={{ margin: 0 }} />
        <Flex align="center" gap="middle">
          <Avatar
            size={64}
            src={user?.photoUrl}
            icon={<UserOutlined />}
            style={{ cursor: user ? 'pointer' : 'default' }}
            onClick={handleUserClick}
          />
          <Flex vertical>
            <Typography.Text type="secondary">Забронировал(а):</Typography.Text>
            {user ? (
              <Typography.Link
                style={{
                  fontSize: token.fontSizeHeading4,
                  fontWeight: 'bold',
                  color: 'inherit',
                }}
                onClick={handleUserClick}
              >
                {user.name} {user.surname}
              </Typography.Link>
            ) : (
              <Typography.Title level={4} style={{ margin: 0 }}>
                Неизвестный клиент
              </Typography.Title>
            )}
            <Typography.Text type="secondary">{user?.email}</Typography.Text>
          </Flex>
        </Flex>
        <Flex vertical gap="middle">
          <Space align="center">
            <TagTwoTone />
            <Typography.Text strong>ID брони:</Typography.Text>
            <Typography.Text code copyable>
              {id}
            </Typography.Text>
          </Space>
          <Space align="center">
            <CalendarTwoTone />
            <Typography.Text strong>Дата:</Typography.Text>
            <Typography.Text>{start.format('DD.MM.YYYY')}</Typography.Text>
          </Space>
          <Space align="center">
            <ClockCircleTwoTone />
            <Typography.Text strong>Время:</Typography.Text>
            <Typography.Text>
              {start.format('HH:mm')} — {end.format('HH:mm')}
              <Typography.Text type="secondary" style={{ marginLeft: 8 }}>
                ({end.diff(start, 'minute')} мин.)
              </Typography.Text>
            </Typography.Text>
          </Space>
          <Space align="center">
            <FileTextTwoTone />
            <Typography.Text strong>Стол:</Typography.Text>
            <Typography.Link
              onClick={() =>
                navigate(
                  AppRoute.BILLIARD_TABLE.replace(
                    ':id',
                    billiardTable?.id || '',
                  ),
                )
              }
            >
              {billiardTable?.title || 'Информация о столе недоступна'}
            </Typography.Link>
          </Space>
          <Space align="center">
            <DollarTwoTone />
            <Typography.Text strong>Итого к оплате:</Typography.Text>
            <Typography.Text style={{ fontSize: '18px', fontWeight: 'bold' }}>
              {totalCost} {PRICE_SYMBOL}
            </Typography.Text>
          </Space>
        </Flex>
        <Card size="small" style={{ backgroundColor: token.colorFillAlter }}>
          <Space>
            <InfoCircleTwoTone />
            <Typography.Text type="secondary">
              Приходите за 5-10 минут до начала бронирования.
            </Typography.Text>
          </Space>
        </Card>
      </Flex>
    </Card>
  );
};
