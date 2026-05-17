import {
  CalendarTwoTone,
  DeleteTwoTone,
  DollarTwoTone,
  EditTwoTone,
  ExclamationCircleFilled,
  FileTextTwoTone,
  FireTwoTone,
  InfoCircleTwoTone,
  TagTwoTone,
} from '@ant-design/icons';
import {
  Button,
  Card,
  Divider,
  Flex,
  List,
  Modal,
  Space,
  Tag,
  theme,
  Tooltip,
  Typography,
} from 'antd';
import { useState, type FC } from 'react';
import { Navigate, useNavigate, useParams } from 'react-router';

import { useBilliardTableById } from '@/api/hooks/billiard_tables/billiard-table-by-id.query';
import { useDeleteBilliardTableById } from '@/api/hooks/billiard_tables/delete-billiard-table-by-id.mutation';
import { useBookingByTableId } from '@/api/hooks/bookings/booking-by-billiard-table-id.query';
import { BilliardTableStatus } from '@/api/types/billiard-tables.types';
import type { FullBookingResponseBody } from '@/api/types/booking.types';
import { BilliardTablePhotoGallery } from '@/components/billiard-table-photo-gallery';
import { BookingCard } from '@/components/booking-card';
import { DetailPanelSkeleton } from '@/components/content-skeletons';
import { CreateBookingModal } from '@/components/create-booking-modal';
import { AppRoute } from '@/constants/app-route.constants';
import { PRICE_SYMBOL } from '@/constants/content.constants';
import { useCurrentUserBilliardTablesPermissions } from '@/hooks/current-user-billiard-tables-permissions.hook';
import { useCurrentUserBookingsPermissions } from '@/hooks/current-user-bookings-permissions.hook';
import { billiardTableStatusToColor } from '@/utils/billiard-table-status-to-color.util';
import { billiardTableStatusToIcon } from '@/utils/billiard-table-status-to-icon.util';
import { billiardTableStatusToText } from '@/utils/billiard-table-status-to-text.util';
import { billiardTableTypeToText } from '@/utils/billiard-table-type-to-text.util';

import styles from './billiard-table.styles.module.scss';

export const BilliardTablePage: FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { token } = theme.useToken();
  const { data: table, isPending } = useBilliardTableById(id ?? '');
  const { data: bookingsByTable, isPending: isBookingsLoading } =
    useBookingByTableId(id ?? '');

  const { canEditTable, canEditTableStatus, canDeleteTable } =
    useCurrentUserBilliardTablesPermissions();
  const { canBookTable, canBookTableManual, canViewBookingsByTable } =
    useCurrentUserBookingsPermissions();

  const { mutateAsync: deleteTable } = useDeleteBilliardTableById(id ?? '');

  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  const handleEdit = () => {
    if (table) {
      void navigate(AppRoute.EDIT_BILLIARD_TABLE.replace(':id', table.id));
    }
  };

  const handleDelete = () => {
    if (!table) {
      return;
    }

    Modal.confirm({
      title: `Вы уверены, что хотите удалить стол '${table.title}'`,
      content: 'Это действие невозможно отменить',
      icon: <ExclamationCircleFilled />,
      okType: 'danger',
      okText: 'Удалить',
      cancelText: 'Отмена',
      onOk: async () => {
        await deleteTable();
        void navigate(AppRoute.BILLIARD_TABLES);
      },
    });
  };

  const handleBookingClick = (booking: FullBookingResponseBody) => {
    void navigate(AppRoute.BOOKING.replace(':id', booking.id));
  };

  const handleOpenBookingModal = () => {
    setIsBookingModalOpen(true);
  };

  const handleCloseBookingModal = () => {
    setIsBookingModalOpen(false);
  };

  if (isPending) {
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
        <DetailPanelSkeleton sectionCount={4} />
      </Card>
    );
  }

  if (!table) {
    return <Navigate to={AppRoute.NOT_FOUND} />;
  }

  const { title, description, hourlyPrice, type, status, photos } = table;

  return (
    <>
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
              Информация о столе
            </Typography.Title>
            <Space>
              {(canEditTable || canEditTableStatus) && (
                <Tooltip title="Редактировать стол">
                  <Button size="large" type="text" onClick={handleEdit}>
                    <EditTwoTone />
                  </Button>
                </Tooltip>
              )}
              {canDeleteTable && (
                <Tooltip title="Удалить стол">
                  <Button
                    danger
                    size="large"
                    type="text"
                    onClick={handleDelete}
                  >
                    <DeleteTwoTone twoToneColor={token.colorError} />
                  </Button>
                </Tooltip>
              )}
              {(canBookTable || canBookTableManual) &&
                status === BilliardTableStatus.Available && (
                  <Button
                    type="primary"
                    size="large"
                    icon={<CalendarTwoTone twoToneColor="#fff" />}
                    onClick={handleOpenBookingModal}
                  >
                    {canBookTableManual
                      ? 'Добавить бронирование'
                      : 'Забронировать'}
                  </Button>
                )}
            </Space>
          </Flex>
          <Typography.Title level={2} style={{ marginTop: 0 }}>
            {title}
          </Typography.Title>

          <Flex wrap="wrap" gap="middle">
            <Space>
              <TagTwoTone />
              <Typography.Text strong>ID:</Typography.Text>
              <Typography.Text code copyable>
                {id}
              </Typography.Text>
            </Space>
            <Space>
              <FireTwoTone />
              <Typography.Text strong>Тип:</Typography.Text>
              <Tag color="blue">{billiardTableTypeToText(type)}</Tag>
            </Space>
            <Space>
              <DollarTwoTone />
              <Typography.Text strong>Цена:</Typography.Text>
              <Typography.Text>
                {hourlyPrice} {PRICE_SYMBOL} / час
              </Typography.Text>
            </Space>
            <Space>
              <InfoCircleTwoTone />
              <Typography.Text strong>Статус:</Typography.Text>
              <Tag
                color={billiardTableStatusToColor(status)}
                icon={billiardTableStatusToIcon(status)}
              >
                {billiardTableStatusToText(status)}
              </Tag>
            </Space>
          </Flex>

          <Flex vertical gap="small">
            <Space>
              <FileTextTwoTone />
              <Typography.Text strong>Описание:</Typography.Text>
            </Space>
            <Typography.Paragraph type="secondary">
              {description || 'Описание не указано'}
            </Typography.Paragraph>
          </Flex>

          <Divider style={{ margin: '12px 0' }} />
          <Flex vertical gap="middle">
            <Typography.Title level={3}>Фотографии стола</Typography.Title>
            <BilliardTablePhotoGallery photos={photos} />
          </Flex>

          <Divider style={{ margin: '12px 0' }} />
          {canViewBookingsByTable && (
            <div style={{ marginTop: 8 }}>
              <Typography.Title level={3}>
                История бронирований стола
              </Typography.Title>
              <List
                loading={isBookingsLoading}
                grid={{ gutter: 16, xs: 1, sm: 2, md: 2, lg: 3, xl: 3 }}
                dataSource={bookingsByTable}
                locale={{
                  emptyText: 'Бронирований для этого стола пока нет',
                }}
                renderItem={(booking) => (
                  <List.Item>
                    <BookingCard
                      booking={booking}
                      onClick={handleBookingClick}
                    />
                  </List.Item>
                )}
              />
            </div>
          )}
        </Flex>
      </Card>

      <CreateBookingModal
        mode={canBookTableManual ? 'user' : 'self'}
        visible={isBookingModalOpen}
        tableId={table.id}
        tableTitle={table.title}
        hourlyPrice={table.hourlyPrice}
        onCancel={handleCloseBookingModal}
      />
    </>
  );
};
