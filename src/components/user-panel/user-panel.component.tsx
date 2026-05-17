import {
  DeleteTwoTone,
  EditTwoTone,
  IdcardTwoTone,
  InfoCircleTwoTone,
  MailTwoTone,
  TagTwoTone,
  UserOutlined,
  CalendarTwoTone,
} from '@ant-design/icons';
import {
  Avatar,
  Button,
  Card,
  Divider,
  Flex,
  List,
  Space,
  Tag,
  theme,
  Tooltip,
  Typography,
} from 'antd';
import type { FC } from 'react';
import { useNavigate } from 'react-router';

import type { FullBookingResponseBody } from '@/api/types/booking.types';
import { BookingCard } from '@/components/booking-card';
import {
  CardGridSkeleton,
  DetailPanelSkeleton,
} from '@/components/content-skeletons';
import { AppRoute } from '@/constants/app-route.constants';
import { userRoleToColor } from '@/utils/user-role-to-color.util';
import { userRoleToText } from '@/utils/user-role-to-text.util';
import { userStatusToColor } from '@/utils/user-status-to-color.util';
import { userStatusToText } from '@/utils/user-status-to-text.util';

import styles from './user-panel.styles.module.scss';
import { type UserPanelProps } from './user-panel.types';

export const UserPanel: FC<UserPanelProps> = ({
  title,
  user,
  bookingsTitle,
  bookingsByUser,
  canViewBookings,
  canEdit,
  canDelete,
  isLoading = false,
  onEdit,
  onDelete,
}) => {
  const { token } = theme.useToken();
  const navigate = useNavigate();

  const handleBookingClick = (booking: FullBookingResponseBody) => {
    void navigate(AppRoute.BOOKING.replace(':id', booking.id));
  };

  if (isLoading) {
    return (
      <Card
        className={styles.panel}
        styles={{
          body: {
            height: '100%',
            overflowY: 'auto',
            display: 'flex',
            flexDirection: 'column',
          },
        }}
      >
        <Flex vertical gap="large">
          <Flex justify="space-between" align="center">
            <Typography.Title level={2} style={{ margin: 0 }}>
              {title}
            </Typography.Title>
            <Space>
              {canEdit && (
                <Button size="large" type="text" disabled>
                  <EditTwoTone />
                </Button>
              )}
              {canDelete && (
                <Button danger size="large" type="text" disabled>
                  <DeleteTwoTone twoToneColor={token.colorError} />
                </Button>
              )}
            </Space>
          </Flex>
          <DetailPanelSkeleton sectionCount={2} />
          {canViewBookings && (
            <>
              <Divider style={{ margin: '12px 0' }} />
              <Flex vertical gap="middle">
                <Space>
                  <CalendarTwoTone />
                  <Typography.Title level={3} style={{ margin: 0 }}>
                    {bookingsTitle}
                  </Typography.Title>
                </Space>
                <CardGridSkeleton
                  cardCount={3}
                  cardHeight={244}
                  grid={{
                    gutter: 16,
                    xs: 1,
                    sm: 2,
                    md: 2,
                    lg: 3,
                    xl: 3,
                  }}
                />
              </Flex>
            </>
          )}
        </Flex>
      </Card>
    );
  }

  if (!user) {
    return null;
  }

  const { id, name, surname, email, status, role, photoUrl } = user;

  return (
    <Card
      className={styles.panel}
      styles={{
        body: {
          height: '100%',
          overflowY: 'auto',
          display: 'flex',
          flexDirection: 'column',
        },
      }}
    >
      <Flex vertical gap="large">
        <Flex justify="space-between" align="center">
          <Typography.Title level={2} style={{ margin: 0 }}>
            {title}
          </Typography.Title>
          <Space>
            {canEdit && (
              <Tooltip title="Редактировать информацию">
                <Button size="large" type="text" onClick={onEdit}>
                  <EditTwoTone />
                </Button>
              </Tooltip>
            )}
            {canDelete && (
              <Tooltip title="Удалить аккаунт">
                <Button danger size="large" type="text" onClick={onDelete}>
                  <DeleteTwoTone twoToneColor={token.colorError} />
                </Button>
              </Tooltip>
            )}
          </Space>
        </Flex>
        <Space align="center" size="large">
          <Avatar src={photoUrl} icon={<UserOutlined />} size={96} />
          <Typography.Title level={2} style={{ margin: 0 }}>
            {name} {surname}
          </Typography.Title>
        </Space>
        <Flex vertical gap="middle">
          <Space align="center">
            <TagTwoTone />
            <Typography.Text strong>ID пользователя:</Typography.Text>
            <Typography.Text code copyable>
              {id}
            </Typography.Text>
          </Space>
          <Space align="center">
            <MailTwoTone />
            <Typography.Text strong>Email:</Typography.Text>
            <Typography.Text copyable>{email}</Typography.Text>
          </Space>
          <Space align="center">
            <IdcardTwoTone />
            <Typography.Text strong>Роль:</Typography.Text>
            <Tag color={userRoleToColor(role)}>{userRoleToText(role)}</Tag>
          </Space>
          <Space align="center">
            <InfoCircleTwoTone />
            <Typography.Text strong>Статус:</Typography.Text>
            <Tag color={userStatusToColor(status)}>
              {userStatusToText(status)}
            </Tag>
          </Space>
        </Flex>
        {canViewBookings && (
          <>
            <Divider style={{ margin: '12px 0' }} />
            <Flex vertical gap="middle">
              <Space>
                <CalendarTwoTone />
                <Typography.Title level={3} style={{ margin: 0 }}>
                  {bookingsTitle}
                </Typography.Title>
              </Space>

              <List
                grid={{
                  gutter: 16,
                  xs: 1,
                  sm: 2,
                  md: 2,
                  lg: 3,
                  xl: 3,
                }}
                dataSource={bookingsByUser}
                locale={{
                  emptyText: 'Список бронирований пуст',
                }}
                renderItem={(booking) => (
                  <List.Item>
                    <BookingCard
                      booking={booking}
                      onClick={() => handleBookingClick(booking)}
                    />
                  </List.Item>
                )}
              />
            </Flex>
          </>
        )}
      </Flex>
    </Card>
  );
};
