import {
  Alert,
  Button,
  Card,
  Flex,
  Form,
  List,
  notification,
  Select,
  Spin,
  Tag,
  Typography,
} from 'antd';
import dayjs, { type Dayjs } from 'dayjs';
import { useEffect, useState, type FC } from 'react';
import { useNavigate } from 'react-router';

import { useAvailableBilliardTables } from '@/api/hooks/bookings/available-billiard-tables.query';
import { useCreateBookingManual } from '@/api/hooks/bookings/create-booking-manual.mutation';
import { useCreateBooking } from '@/api/hooks/bookings/create-booking.mutation';
import { useCurrentUser } from '@/api/hooks/users/current-user.query';
import { useUsersSimplified } from '@/api/hooks/users/users-simplified.query';
import type { BilliardTableId } from '@/api/types/billiard-tables.types';
import type { AvailableBilliardTableResponseBody } from '@/api/types/booking.types';
import { UserRole, type UserId } from '@/api/types/users.types';
import { TYPE_OPTIONS } from '@/components/billiard-table-form/billiard-table-from.constants';
import { BookingDateSelector } from '@/components/create-booking-modal/components/booking-date-selector/booking-date-selector.component';
import { BookingTimeRangeSelector } from '@/components/create-booking-modal/components/booking-time-range-selector/booking-time-range-selector.component';
import type { BookingTimeRangeValue } from '@/components/create-booking-modal/components/booking-time-range-selector/booking-time-range-selector.types';
import {
  formatBookingSlotTime,
  getBookingDateTimeRange,
  getBookingTimeMinutes,
} from '@/components/create-booking-modal/components/booking-time-range-selector/booking-time-range-selector.utils';
import { BookingUserSelector } from '@/components/create-booking-modal/components/booking-user-selector/booking-user-selector.component';
import { PageHeader } from '@/components/page-header';
import { AppRoute } from '@/constants/app-route.constants';
import { PRICE_SYMBOL } from '@/constants/content.constants';
import { useCurrentUserBookingsPermissions } from '@/hooks/current-user-bookings-permissions.hook';
import { billiardTableTypeToText } from '@/utils/billiard-table-type-to-text.util';

import styles from './create-booking.styles.module.scss';

type CreateBookingPageForm = {
  type?: AvailableBilliardTableResponseBody['type'];
  date: Dayjs;
  timeRange?: [Dayjs, Dayjs];
  userId?: UserId;
};

type RequestError = {
  response?: {
    status?: number;
    data?: {
      message?: string | string[];
    };
  };
};

const TABLE_ALREADY_BOOKED_MESSAGE =
  'Этот стол уже заняли на выбранное время. Обновите список свободных столов.';

const getRequestErrorMessage = (error: unknown): string => {
  const requestError = error as RequestError;

  if (requestError.response?.status === 409) {
    return TABLE_ALREADY_BOOKED_MESSAGE;
  }

  const message = requestError.response?.data?.message;

  if (Array.isArray(message)) {
    return message.join(', ');
  }

  return message ?? 'Не удалось создать бронирование';
};

const getSelectedTableCardClassName = (isSelected: boolean) =>
  [styles.availableTableCard, isSelected ? styles.selectedTableCard : '']
    .filter(Boolean)
    .join(' ');

const formatSelectedDate = (date?: Dayjs) =>
  date ? date.format('DD.MM.YYYY') : 'Не выбрана';

const getCreateBookingSubtitle = (isManualBooking: boolean) =>
  isManualBooking
    ? 'Бронирование для клиента с выбором стола и времени'
    : 'Выбор стола, даты и времени';

const getTimeRangeLabel = (
  selectedDate: Dayjs,
  rangeValue: BookingTimeRangeValue,
) => {
  if (!rangeValue?.[0] || !rangeValue[1]) {
    return 'Не выбрано';
  }

  const start = formatBookingSlotTime(
    getBookingTimeMinutes(rangeValue[0], selectedDate),
  );
  const end = formatBookingSlotTime(
    getBookingTimeMinutes(rangeValue[1], selectedDate),
  );

  return `${start} - ${end}`;
};

export const CreateBookingPage: FC = () => {
  const [form] = Form.useForm<CreateBookingPageForm>();
  const navigate = useNavigate();
  const { data: currentUser } = useCurrentUser();
  const { canBookTableManual } = useCurrentUserBookingsPermissions();
  const { data: users = [] } = useUsersSimplified(canBookTableManual);
  const [selectedTableId, setSelectedTableId] = useState<BilliardTableId>();

  const selectedType = Form.useWatch('type', form);
  const selectedUserId = Form.useWatch('userId', form);
  const selectedDate =
    Form.useWatch('date', form) ?? dayjs().utc(true).startOf('day');
  const selectedRange = Form.useWatch(
    'timeRange',
    form,
  ) as BookingTimeRangeValue;
  const selectedUser = users.find(({ id }) => id === selectedUserId);
  const bookingRange =
    selectedRange?.[0] && selectedRange[1]
      ? getBookingDateTimeRange(selectedDate, [
          selectedRange[0],
          selectedRange[1],
        ])
      : null;
  const availableTablesParams =
    selectedType && bookingRange
      ? {
          type: selectedType,
          startTime: bookingRange.startTime,
          endTime: bookingRange.endTime,
        }
      : null;
  const availabilityKey = availableTablesParams
    ? `${availableTablesParams.type}:${availableTablesParams.startTime}:${availableTablesParams.endTime}`
    : '';
  const availableTablesQuery = useAvailableBilliardTables(
    availableTablesParams,
  );
  const availableTables = availableTablesQuery.data ?? [];
  const selectedTable = availableTables.find(
    ({ id }) => id === selectedTableId,
  );
  const isManualBooking =
    canBookTableManual &&
    (currentUser?.role ?? UserRole.User) >= UserRole.Manager;
  const isSubmitDisabled =
    !bookingRange ||
    !selectedTable ||
    (isManualBooking && !selectedUserId) ||
    availableTablesQuery.isFetching;

  const { mutateAsync: createBooking, isPending: isCreateBookingPending } =
    useCreateBooking();
  const {
    mutateAsync: createBookingManual,
    isPending: isCreateBookingManualPending,
  } = useCreateBookingManual();
  const isSubmitting = isCreateBookingPending || isCreateBookingManualPending;

  useEffect(() => {
    setSelectedTableId(undefined);
  }, [availabilityKey]);

  const handleCancel = () => {
    void navigate(isManualBooking ? AppRoute.BOOKINGS : AppRoute.MY_BOOKINGS);
  };

  const handleTableSelect = (tableId: BilliardTableId) => {
    setSelectedTableId(tableId);
  };

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      const { date, timeRange, userId } = values;

      if (!selectedTable || !timeRange) {
        return;
      }

      const { startTime, endTime } = getBookingDateTimeRange(date, timeRange);
      const payload = {
        billiardTableId: selectedTable.id,
        startTime,
        endTime,
      };
      const booking = isManualBooking
        ? await createBookingManual({
            ...payload,
            userId: userId!,
          })
        : await createBooking(payload);

      notification.success({
        message: isManualBooking
          ? 'Бронирование создано'
          : 'Успешно забронировано',
      });
      void navigate(
        booking.id
          ? AppRoute.BOOKING.replace(':id', booking.id)
          : isManualBooking
            ? AppRoute.BOOKINGS
            : AppRoute.MY_BOOKINGS,
      );
    } catch (error) {
      notification.error({
        message: 'Ошибка',
        description: getRequestErrorMessage(error),
      });

      if ((error as RequestError).response?.status === 409) {
        await availableTablesQuery.refetch();
      }
    }
  };

  const renderAvailableTable = (table: AvailableBilliardTableResponseBody) => {
    const isSelected = selectedTableId === table.id;

    return (
      <List.Item>
        <Card className={getSelectedTableCardClassName(isSelected)}>
          <Flex vertical gap="small">
            <Flex justify="space-between" gap="middle" align="start">
              <div>
                <Typography.Title level={4} className={styles.tableTitle}>
                  {table.title}
                </Typography.Title>
                <Tag color="blue">{billiardTableTypeToText(table.type)}</Tag>
              </div>
              <Button
                type={isSelected ? 'primary' : 'default'}
                onClick={() => handleTableSelect(table.id)}
              >
                {isSelected ? 'Выбрано' : 'Выбрать'}
              </Button>
            </Flex>
            <div className={styles.tableMeta}>
              <Typography.Text>
                {table.hourlyPrice} {PRICE_SYMBOL} / час
              </Typography.Text>
              <Typography.Text strong>
                Итого: {table.totalCost} {PRICE_SYMBOL}
              </Typography.Text>
            </div>
          </Flex>
        </Card>
      </List.Item>
    );
  };

  const renderAvailableTables = () => {
    if (!availableTablesParams) {
      return (
        <Alert
          message="Выберите тип бильярда, дату и время, чтобы увидеть свободные столы."
          type="info"
          showIcon
        />
      );
    }

    if (availableTablesQuery.isFetching) {
      return (
        <Flex justify="center" className={styles.stateBlock}>
          <Typography.Text type="secondary">
            Ищем свободные столы...
          </Typography.Text>
        </Flex>
      );
    }

    if (availableTablesQuery.isError) {
      return (
        <Alert
          message="Не удалось загрузить свободные столы."
          type="error"
          showIcon
        />
      );
    }

    if (!availableTables.length) {
      return (
        <Alert
          message="На выбранное время свободных столов нет. Попробуйте выбрать другое время или тип бильярда."
          type="warning"
          showIcon
        />
      );
    }

    return (
      <List
        grid={{ gutter: 16, xs: 1, sm: 1, md: 2, lg: 2, xl: 3, xxl: 3 }}
        dataSource={availableTables}
        renderItem={renderAvailableTable}
      />
    );
  };

  return (
    <Card className={styles.panel}>
      <Spin spinning={isSubmitting}>
        <Flex vertical gap="large" className={styles.content}>
          <PageHeader
            eyebrow="Операции"
            title="Создание бронирования"
            subtitle={getCreateBookingSubtitle(isManualBooking)}
            actions={<Button onClick={handleCancel}>Назад</Button>}
          />

          <Form
            form={form}
            layout="vertical"
            initialValues={{ date: dayjs().utc(true).startOf('day') }}
          >
            {isManualBooking ? (
              <Card className={`${styles.section} ${styles.userSelectorCard}`}>
                <BookingUserSelector />
              </Card>
            ) : null}

            <Card className={styles.section}>
              <Form.Item
                name="type"
                label="Выберите тип бильярда"
                rules={[{ required: true, message: 'Это поле обязательно' }]}
              >
                <Select options={TYPE_OPTIONS} />
              </Form.Item>
              <BookingDateSelector />
              <BookingTimeRangeSelector
                key={selectedDate.format('YYYY-MM-DD')}
              />
            </Card>
          </Form>

          <Card title="Свободные столы" className={styles.section}>
            {renderAvailableTables()}
          </Card>

          <Card title="Итог брони" className={styles.section}>
            <div className={styles.summary}>
              {isManualBooking ? (
                <div className={styles.summaryRow}>
                  <Typography.Text type="secondary">
                    Пользователь
                  </Typography.Text>
                  <Typography.Text>
                    {selectedUser
                      ? `${selectedUser.surname} ${selectedUser.name}`
                      : 'Не выбран'}
                  </Typography.Text>
                </div>
              ) : null}
              <div className={styles.summaryRow}>
                <Typography.Text type="secondary">Тип бильярда</Typography.Text>
                <Typography.Text>
                  {selectedType
                    ? billiardTableTypeToText(selectedType)
                    : 'Не выбран'}
                </Typography.Text>
              </div>
              <div className={styles.summaryRow}>
                <Typography.Text type="secondary">Дата</Typography.Text>
                <Typography.Text>
                  {formatSelectedDate(selectedDate)}
                </Typography.Text>
              </div>
              <div className={styles.summaryRow}>
                <Typography.Text type="secondary">Время</Typography.Text>
                <Typography.Text>
                  {getTimeRangeLabel(selectedDate, selectedRange)}
                </Typography.Text>
              </div>
              <div className={styles.summaryRow}>
                <Typography.Text type="secondary">Стол</Typography.Text>
                <Typography.Text>
                  {selectedTable?.title ?? 'Не выбран'}
                </Typography.Text>
              </div>
              <div className={styles.summaryRow}>
                <Typography.Text type="secondary">
                  Итоговая стоимость
                </Typography.Text>
                <Typography.Text strong>
                  {selectedTable
                    ? `${selectedTable.totalCost} ${PRICE_SYMBOL}`
                    : 'Не рассчитана'}
                </Typography.Text>
              </div>
            </div>
          </Card>

          <Flex justify="end" gap="small" className={styles.footer}>
            <Button onClick={handleCancel}>Отмена</Button>
            <Button
              type="primary"
              disabled={isSubmitDisabled}
              loading={isSubmitting}
              onClick={handleSubmit}
            >
              {isManualBooking ? 'Создать бронирование' : 'Забронировать'}
            </Button>
          </Flex>
        </Flex>
      </Spin>
    </Card>
  );
};
