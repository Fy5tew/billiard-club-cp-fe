import {
  ArrowRightOutlined,
  LoginOutlined,
  NotificationOutlined,
  ReadOutlined,
  TrophyOutlined,
} from '@ant-design/icons';
import { Button, Card, Typography } from 'antd';
import type { FC } from 'react';
import { useNavigate } from 'react-router';

import { AppRoute } from '@/constants/app-route.constants';

import styles from './guest-view.styles.module.scss';

const opportunities = [
  {
    key: 'tables',
    title: 'Каталог столов',
    description:
      'Смотрите фотографии, сравнивайте стоимость и выбирайте удобный стол для следующего визита',
    icon: <ReadOutlined />,
    route: AppRoute.BILLIARD_TABLES,
    actionLabel: 'Открыть каталог',
  },
  {
    key: 'tournaments',
    title: 'Турниры клуба',
    description:
      'Следите за расписанием, составом участников и результатами ближайших турниров',
    icon: <TrophyOutlined />,
    route: AppRoute.TOURNAMENTS,
    actionLabel: 'Смотреть турниры',
  },
  {
    key: 'news',
    title: 'Новости клуба',
    description:
      'Узнавайте об изменениях расписания, анонсах и важных новостях клуба',
    icon: <NotificationOutlined />,
    route: AppRoute.NEWS,
    actionLabel: 'Перейти к новостям',
  },
];

export const GuestView: FC = () => {
  const navigate = useNavigate();

  return (
    <div className={styles.shell}>
      <section className={styles.heroGrid}>
        <Card className={styles.heroCard}>
          <Typography.Text className={styles.eyebrow}>
            Бильярдный клуб
          </Typography.Text>
          <Typography.Title level={1} className={styles.title}>
            Всё, что нужно для игры, турниров и планирования визитов, собрано в
            одном месте
          </Typography.Title>
          <Typography.Paragraph className={styles.subtitle}>
            Гостям доступны каталог столов, турнирная афиша и новости клуба, а
            после входа откроются личные бронирования, история заявок и быстрые
            переходы к нужным разделам
          </Typography.Paragraph>

          <div className={styles.heroActions}>
            <Button
              type="primary"
              size="large"
              icon={<ArrowRightOutlined />}
              onClick={() => void navigate(AppRoute.BILLIARD_TABLES)}
            >
              Выбрать стол
            </Button>
            <Button
              size="large"
              icon={<LoginOutlined />}
              onClick={() => void navigate(AppRoute.LOGIN)}
            >
              Войти в аккаунт
            </Button>
          </div>
        </Card>

        <Card className={styles.sideCard}>
          <div className={styles.sideContent}>
            <Typography.Text className={styles.sideEyebrow}>
              После регистрации
            </Typography.Text>
            <Typography.Title level={3} className={styles.sideTitle}>
              Что откроется в личном кабинете
            </Typography.Title>
            <Typography.Paragraph className={styles.sideText}>
              Бронирования столов, участия в турнирах, история игр, и многое
              другое
            </Typography.Paragraph>
          </div>

          <div className={styles.sideActions}>
            <Button
              block
              size="large"
              className={styles.sideAction}
              onClick={() => void navigate(AppRoute.REGISTER)}
            >
              Создать аккаунт
            </Button>
          </div>
        </Card>
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHeading}>
          <Typography.Title level={2} className={styles.sectionTitle}>
            Что можно сделать уже сейчас
          </Typography.Title>
          <Typography.Paragraph className={styles.sectionSubtitle}>
            Начните с нужного раздела и познакомьтесь с клубом в удобном темпе
          </Typography.Paragraph>
        </div>

        <div className={styles.cardsGrid}>
          {opportunities.map((item) => (
            <Card key={item.key} className={styles.infoCard}>
              <div className={styles.cardIcon}>{item.icon}</div>
              <Typography.Title level={3} className={styles.cardTitle}>
                {item.title}
              </Typography.Title>
              <Typography.Paragraph className={styles.cardDescription}>
                {item.description}
              </Typography.Paragraph>
              <Button
                type="link"
                className={styles.cardAction}
                onClick={() => void navigate(item.route)}
              >
                {item.actionLabel}
              </Button>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
};
