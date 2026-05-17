import {
  ClockCircleTwoTone,
  DollarTwoTone,
  InfoCircleTwoTone,
  TagTwoTone,
  CalendarTwoTone,
  FileTextTwoTone,
  UserOutlined,
  ExclamationCircleFilled,
  CreditCardOutlined,
  LockOutlined,
  CalendarOutlined,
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
  Button,
  Spin,
  Modal,
  message,
  Col,
  Row,
  Input,
  Alert,
} from 'antd';
import dayjs from 'dayjs';
import { useState, type FC } from 'react';
import { Navigate, useNavigate, useParams } from 'react-router';

import { useBookingById } from '@/api/hooks/bookings/booking-by-id.query';
import { useCurrentUser } from '@/api/hooks/users/current-user.query';
import { BookingStatus } from '@/api/types/booking.types';
import { DetailPanelSkeleton } from '@/components/content-skeletons';
import { AppRoute } from '@/constants/app-route.constants';
import { PRICE_SYMBOL } from '@/constants/content.constants';
import { bookingStatusToColor } from '@/utils/booking-status-to-color.util';
import { bookingStatusToText } from '@/utils/booking-status-to-text.util';
import { isOutdatedBooking } from '@/utils/is-outdated-booking.util';

import { useBookingActions } from './booking-actions.hook';
import { useBookingPermissions } from './booking-permissions.hook';
import styles from './booking.styles.module.scss';

export const BookingPage: FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { token } = theme.useToken();

  const { data: currentUser } = useCurrentUser();
  const { data: booking, isPending } = useBookingById(id ?? '');

  const {
    canCancelBooking,
    canConfirmBooking,
    canRejectBooking,
    canPayBooking,
    canPayBookingManual,
  } = useBookingPermissions(booking);

  const {
    isPending: isActionRunning,
    cancelBooking,
    confirmBooking,
    rejectBooking,
    payBooking,
    payBookingManual,
  } = useBookingActions(booking?.id ?? '');

  const [isPaymentModalVisible, setIsPaymentModalVisible] = useState(false);
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);

  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvc, setCvc] = useState('');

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
  if (!booking) return <Navigate to={AppRoute.NOT_FOUND} />;

  const { user, billiardTable, startTime, endTime, totalCost } = booking;
  const isSelfBooking = !!currentUser && !!user && currentUser.id === user.id;

  const start = dayjs(startTime).utc();
  const end = dayjs(endTime).utc();

  const isOutdated = isOutdatedBooking(booking);
  const status = isOutdated ? BookingStatus.Outdated : booking.status;

  const isApproved =
    status === BookingStatus.Confirmed || status === BookingStatus.Paid;

  const showPaymentModal = () => setIsPaymentModalVisible(true);
  const hidePaymentModal = () => {
    if (!isProcessingPayment) {
      setIsPaymentModalVisible(false);
      setCardNumber('');
      setExpiry('');
      setCvc('');
    }
  };

  const handleFakePayment = async () => {
    setIsProcessingPayment(true);

    setTimeout(async () => {
      try {
        await payBooking();
        message.success('Оплата прошла успешно!');
        setIsPaymentModalVisible(false);
        setCardNumber('');
        setExpiry('');
        setCvc('');
      } catch {
        message.error('Ошибка при проведении транзакции');
      } finally {
        setIsProcessingPayment(false);
      }
    }, 2000);
  };

  const handleUserClick = () => {
    if (user?.id) {
      void navigate(AppRoute.USER.replace(':id', user.id));
    }
  };

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '');
    const formattedValue = value
      .replace(/(\d{4})(?=\d)/g, '$1 ')
      .substring(0, 19);
    setCardNumber(formattedValue);
  };

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 2) {
      value = value.substring(0, 2) + '/' + value.substring(2, 4);
    }
    setExpiry(value.substring(0, 5));
  };

  const handleCvcChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '').substring(0, 3);
    setCvc(value);
  };

  const handleCancelBooking = async () => {
    const handleOk = async () => {
      await cancelBooking();
    };

    Modal.confirm({
      title: 'Вы уверены, что хотите отменить боронирование?',
      content: 'Это действие невозможно отменить',
      icon: <ExclamationCircleFilled />,
      okType: 'danger',
      okText: 'Отменить',
      cancelText: 'Назад',
      onOk: handleOk,
    });
  };

  const handleConfirmBooking = async () => {
    const handleOk = async () => {
      await confirmBooking();
    };

    Modal.confirm({
      title: 'Вы уверены, что хотите подтвердить боронирование?',
      content: 'Это действие можно будет отменить в будущем',
      icon: <ExclamationCircleFilled />,
      okType: 'danger',
      okText: 'Подтвердить',
      cancelText: 'Назад',
      onOk: handleOk,
    });
  };

  const handleRejectBooking = async () => {
    const handleOk = async () => {
      await rejectBooking();
    };

    Modal.confirm({
      title: 'Вы уверены, что хотите отклонить боронирование?',
      content: 'Это действие невозможно отменить',
      icon: <ExclamationCircleFilled />,
      okType: 'danger',
      okText: 'Отклонить',
      cancelText: 'Назад',
      onOk: handleOk,
    });
  };

  const handlePayBooking = async () => {
    showPaymentModal();
  };

  const handlePayBookingManual = async () => {
    const handleOk = async () => {
      await payBookingManual();
    };

    Modal.confirm({
      title: 'Вы уверены, что хотите подтвердить оплату боронирования?',
      content: 'Это действие невозможно отменить',
      icon: <ExclamationCircleFilled />,
      okType: 'danger',
      okText: 'Подтвердить',
      cancelText: 'Назад',
      onOk: handleOk,
    });
  };

  const isPaymentDisabled =
    cardNumber.length < 19 || expiry.length < 5 || cvc.length < 3;

  return (
    <>
      <Card className={styles.panel}>
        <Spin size="large" spinning={isActionRunning}>
          <Flex vertical gap="large">
            <Flex justify="space-between" align="center">
              <Space align="center">
                <Typography.Title level={2} style={{ margin: 0 }}>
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
                <Typography.Text type="secondary">
                  Забронировал(а):
                </Typography.Text>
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
                <Typography.Text type="secondary">
                  {user?.email}
                </Typography.Text>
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
                <Typography.Text
                  style={{ fontSize: '18px', fontWeight: 'bold' }}
                >
                  {totalCost} {PRICE_SYMBOL}
                </Typography.Text>
              </Space>
            </Flex>
            {isSelfBooking && isApproved && (
              <Card
                size="small"
                style={{ backgroundColor: token.colorFillAlter }}
              >
                <Space>
                  <InfoCircleTwoTone />
                  <Typography.Text type="secondary">
                    Приходите за 5-10 минут до начала бронирования.
                  </Typography.Text>
                </Space>
              </Card>
            )}
            {!isOutdated && (
              <Space>
                {canCancelBooking && (
                  <Button danger onClick={handleCancelBooking}>
                    Отменить бронирование
                  </Button>
                )}
                {canPayBooking && (
                  <Button
                    color="green"
                    variant="outlined"
                    onClick={handlePayBooking}
                  >
                    Оплатить бронирование
                  </Button>
                )}
                {canConfirmBooking && (
                  <Button
                    color="green"
                    variant="outlined"
                    onClick={handleConfirmBooking}
                  >
                    Подтвердить бронирование
                  </Button>
                )}
                {canRejectBooking && (
                  <Button danger onClick={handleRejectBooking}>
                    Отклонить бронирование
                  </Button>
                )}
                {canPayBookingManual && (
                  <Button
                    color="green"
                    variant="solid"
                    onClick={handlePayBookingManual}
                  >
                    Отметить оплату
                  </Button>
                )}
              </Space>
            )}
          </Flex>
        </Spin>
      </Card>
      <Modal
        title={
          <Space>
            <CreditCardOutlined style={{ color: token.colorPrimary }} />
            <span>Оплата бронирования</span>
          </Space>
        }
        open={isPaymentModalVisible}
        onOk={handleFakePayment}
        onCancel={hidePaymentModal}
        confirmLoading={isProcessingPayment}
        okText={isProcessingPayment ? 'Проверка...' : 'Оплатить'}
        cancelText="Отмена"
        maskClosable={!isProcessingPayment}
        closable={!isProcessingPayment}
        okButtonProps={{ disabled: isPaymentDisabled }}
      >
        <Flex vertical gap="middle" style={{ marginTop: 16 }}>
          <Alert
            message={`К оплате: ${totalCost} ${PRICE_SYMBOL}`}
            type="info"
            showIcon
          />
          <Typography.Text type="secondary">
            Введите данные карты:
          </Typography.Text>
          <Input
            prefix={<CreditCardOutlined />}
            placeholder="0000 0000 0000 0000"
            disabled={isProcessingPayment}
            value={cardNumber}
            onChange={handleCardNumberChange}
            autoComplete="off"
          />
          <Row>
            <Col span={12}>
              <Input
                prefix={<CalendarOutlined />}
                placeholder="ММ/ГГ"
                disabled={isProcessingPayment}
                value={expiry}
                onChange={handleExpiryChange}
                autoComplete="off"
              />
            </Col>
            <Col span={11} offset={1}>
              <Input.Password
                prefix={<LockOutlined />}
                placeholder="CVC"
                maxLength={3}
                disabled={isProcessingPayment}
                value={cvc}
                onChange={handleCvcChange}
                autoComplete="off"
              />
            </Col>
          </Row>
        </Flex>
      </Modal>
    </>
  );
};
