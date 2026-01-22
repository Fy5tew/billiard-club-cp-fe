import {
  DeleteTwoTone,
  EditTwoTone,
  DollarTwoTone,
  InfoCircleTwoTone,
  TagTwoTone,
  FireTwoTone,
  FileTextTwoTone,
  ExclamationCircleFilled,
  CalendarTwoTone,
} from '@ant-design/icons';
import {
  Button,
  Card,
  Flex,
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
import { CreateBookingModal } from '@/components/create-booking-modal';
import { Loader } from '@/components/loader';
import { AppRoute } from '@/constants/app-route.constants';
import { useCurrentUserBilliardTablesPermissions } from '@/hooks/current-user-billiard-tables-permissions.hook';
import { useCurrentUserBookingsPermissions } from '@/hooks/current-user-bookings-permissions.hook';
import { billiardTableStatusToColor } from '@/utils/billiard-table-status-to-color.util';
import { billiardTableStatusToIcon } from '@/utils/billiard-table-status-to-icon.util';
import { billiardTableStatusToText } from '@/utils/billiard-table-status-to-text.util';

import styles from './billiard-table.styles.module.scss';

export const BilliardTablePage: FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { token } = theme.useToken();
  const { data: table, isPending, isError } = useBilliardTableById(id ?? '');
  const { canEditTable, canEditTableStatus, canDeleteTable } =
    useCurrentUserBilliardTablesPermissions();
  const { canBookTable } = useCurrentUserBookingsPermissions();

  const { mutateAsync: deleteTable } = useDeleteBilliardTableById(id ?? '');

  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  const handleEdit = () => {
    if (table) {
      void navigate(AppRoute.EDIT_BILLIARD_TABLE.replace(':id', table.id));
    }
  };

  const handleDelete = () => {
    if (!table) return;

    const handleOk = async () => {
      await deleteTable();
      void navigate(AppRoute.BILLIARD_TABLES);
    };

    const { title } = table;

    Modal.confirm({
      title: `Вы уверены, что хотите удалить стол '${title}'`,
      content: 'Это действие невозможно отменить',
      icon: <ExclamationCircleFilled />,
      okType: 'danger',
      okText: 'Удалить',
      cancelText: 'Отмена',
      onOk: handleOk,
    });
  };

  if (isPending) {
    return <Loader />;
  }

  if (isError) {
    return <h1>Something went wrong</h1>;
  }

  if (!table) {
    return <Navigate to={AppRoute.NOT_FOUND} />;
  }

  const { title, description, hourlyPrice, type, status } = table;

  return (
    <>
      <Card className={styles.panel}>
        <Flex vertical gap="large">
          <Space align="center">
            <Typography.Title>Информация о столе</Typography.Title>
            {canBookTable && (
              <Button
                type="primary"
                size="large"
                icon={<CalendarTwoTone twoToneColor="#fff" />}
                block
                onClick={() => setIsBookingModalOpen(true)}
              >
                Забронировать стол
              </Button>
            )}
            {(canEditTable || canEditTableStatus) && (
              <Tooltip title="Редактировать стол">
                <Button size="large" type="text" onClick={handleEdit}>
                  <EditTwoTone />
                </Button>
              </Tooltip>
            )}
            {canDeleteTable && (
              <Tooltip title="Удалить стол">
                <Button danger size="large" type="text" onClick={handleDelete}>
                  <DeleteTwoTone twoToneColor={token.colorError} />
                </Button>
              </Tooltip>
            )}
          </Space>
          <Typography.Title level={2}>{title}</Typography.Title>
          <Space align="center">
            <TagTwoTone />
            <Typography.Text strong>ID стола:</Typography.Text>
            <Typography.Text code copyable>
              {id}
            </Typography.Text>
          </Space>
          <Space align="center">
            <FireTwoTone />
            <Typography.Text strong>Тип стола:</Typography.Text>
            <Tag color="blue">{type}</Tag>
          </Space>
          <Space align="center">
            <DollarTwoTone />
            <Typography.Text strong>Стоимость часа:</Typography.Text>
            <Typography.Text>{hourlyPrice} ₽ / час</Typography.Text>
          </Space>
          <Space align="center">
            <InfoCircleTwoTone />
            <Typography.Text strong>Статус:</Typography.Text>
            <Tag
              color={billiardTableStatusToColor(status)}
              icon={billiardTableStatusToIcon(status)}
            >
              {billiardTableStatusToText(status)}
            </Tag>
          </Space>
          <Flex vertical gap="small">
            <Space>
              <FileTextTwoTone />
              <Typography.Text strong>Описание:</Typography.Text>
            </Space>
            <Typography.Paragraph type="secondary">
              {description || 'Описание не указано'}
            </Typography.Paragraph>
          </Flex>
        </Flex>
      </Card>
      <CreateBookingModal
        visible={isBookingModalOpen}
        tableId={table.id}
        tableTitle={table.title}
        onCancel={() => setIsBookingModalOpen(false)}
      />
    </>
  );
};
