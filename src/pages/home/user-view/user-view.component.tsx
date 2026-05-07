import {
  RocketTwoTone,
  ThunderboltTwoTone,
  CheckCircleTwoTone,
  LoginOutlined,
  ArrowRightOutlined,
} from '@ant-design/icons';
import { Button, Card, Col, Flex, Row, Space, Typography, theme } from 'antd';
import type { FC } from 'react';
import { useNavigate } from 'react-router';

import { useCurrentUser } from '@/api/hooks/users/current-user.query';
import { AppRoute } from '@/constants/app-route.constants';

import styles from './user-view.styles.module.scss';

const { Title, Text, Paragraph } = Typography;

export const UserView: FC = () => {
  const navigate = useNavigate();
  const { token } = theme.useToken();
  const { data: currentUser } = useCurrentUser();

  const isLoggedIn = !!currentUser;
  const handlePrimaryActionClick = () => {
    void navigate(
      isLoggedIn ? AppRoute.CREATE_BOOKING : AppRoute.BILLIARD_TABLES,
    );
  };

  return (
    <Card
      className={styles.panel}
      styles={{
        body: {
          height: '100%',
          overflowY: 'auto',
          display: 'flex',
          flexDirection: 'column',
          padding: '24px',
        },
      }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto', width: '100%' }}>
        <Flex
          vertical
          align="center"
          style={{ textAlign: 'center', marginBottom: 64, marginTop: 40 }}
        >
          <Title style={{ fontSize: '3rem', marginBottom: 16 }}>
            Бильярдный клуб{' '}
            <span style={{ color: token.colorPrimary }}>bccp</span>
          </Title>
          <Paragraph
            style={{ fontSize: '1.25rem', maxWidth: 700 }}
            type="secondary"
          >
            Забронируйте идеальный стол для игры с друзьями в пару кликов.
            Профессиональное оборудование, уютная атмосфера и лучший сервис.
          </Paragraph>
          <Space size="middle" style={{ marginTop: 24 }}>
            <Button
              type="primary"
              size="large"
              icon={<ArrowRightOutlined />}
              onClick={handlePrimaryActionClick}
            >
              {isLoggedIn ? 'Подобрать стол' : 'Выбрать стол'}
            </Button>
            {!isLoggedIn && (
              <Button
                size="large"
                icon={<LoginOutlined />}
                onClick={() => navigate(AppRoute.LOGIN)}
              >
                Войти в аккаунт
              </Button>
            )}
          </Space>
        </Flex>
        <Row gutter={[24, 24]} style={{ marginBottom: 64 }}>
          <Col xs={24} md={8}>
            <Card hoverable style={{ height: '100%' }}>
              <RocketTwoTone style={{ fontSize: 32, marginBottom: 16 }} />
              <Title level={4}>Быстрое бронирование</Title>
              <Text type="secondary">
                Никаких звонков. Выбирайте свободное время прямо на карте столов
                в реальном времени.
              </Text>
            </Card>
          </Col>
          <Col xs={24} md={8}>
            <Card hoverable style={{ height: '100%' }}>
              <ThunderboltTwoTone
                twoToneColor="#eb2f96"
                style={{ fontSize: 32, marginBottom: 16 }}
              />
              <Title level={4}>Профессиональная база</Title>
              <Text type="secondary">
                Столы для русского бильярда и американского пула,
                соответствующие мировым стандартам.
              </Text>
            </Card>
          </Col>
          <Col xs={24} md={8}>
            <Card hoverable style={{ height: '100%' }}>
              <CheckCircleTwoTone
                twoToneColor="#52c41a"
                style={{ fontSize: 32, marginBottom: 16 }}
              />
              <Title level={4}>Управление заказами</Title>
              <Text type="secondary">
                Личный кабинет с историей игр и возможностью отменить бронь в
                любой момент.
              </Text>
            </Card>
          </Col>
        </Row>
        {!isLoggedIn && (
          <Card
            style={{
              background: token.colorFillAlter,
              borderRadius: 16,
              border: 'none',
              textAlign: 'center',
              padding: '40px 0',
              marginBottom: 40,
            }}
          >
            <Title level={2}>Впервые у нас?</Title>
            <Paragraph style={{ marginBottom: 32 }}>
              Создайте аккаунт прямо сейчас, чтобы начать копить бонусные баллы
              и получать скидки.
            </Paragraph>
            <Button
              type="primary"
              ghost
              size="large"
              onClick={() => navigate(AppRoute.REGISTER)}
            >
              Зарегистрироваться
            </Button>
          </Card>
        )}
        <Flex justify="center" style={{ paddingBottom: 40 }}>
          <Text type="secondary">
            © 2026 bccp. Работаем ежедневно с 09:00 до 00:00
          </Text>
        </Flex>
      </div>
    </Card>
  );
};
