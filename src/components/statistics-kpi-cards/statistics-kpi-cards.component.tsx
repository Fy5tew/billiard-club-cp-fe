import {
  CalendarOutlined,
  ClockCircleOutlined,
  CloseCircleOutlined,
  DollarOutlined,
  LineChartOutlined,
  RiseOutlined,
} from '@ant-design/icons';
import { Col, Row, Statistic } from 'antd';
import type { FC } from 'react';

import type { StatisticsKpiResponseBody } from '@/api/types/statistics.types';
import { formatStatisticsMoney } from '@/utils/format-statistics-money.util';

import styles from './statistics-kpi-cards.styles.module.scss';

type StatisticsKpiCardsProps = {
  kpi: StatisticsKpiResponseBody;
};

const formatMoney = (value?: number | string) =>
  formatStatisticsMoney(Number(value ?? 0));

export const StatisticsKpiCards: FC<StatisticsKpiCardsProps> = ({ kpi }) => (
  <Row gutter={[16, 16]}>
    <Col xs={24} sm={12} xl={8}>
      <div className={styles.card}>
        <Statistic
          title="Количество бронирований"
          value={kpi.bookingsCount}
          prefix={<CalendarOutlined />}
        />
      </div>
    </Col>
    <Col xs={24} sm={12} xl={8}>
      <div className={styles.card}>
        <Statistic
          title="Количество отмен"
          value={kpi.cancelledBookingsCount}
          prefix={<CloseCircleOutlined />}
        />
      </div>
    </Col>
    <Col xs={24} sm={12} xl={8}>
      <div className={styles.card}>
        <Statistic
          title="Средняя длительность игры"
          value={kpi.averagePlayDuration}
          suffix="ч"
          precision={2}
          prefix={<ClockCircleOutlined />}
        />
      </div>
    </Col>
    <Col xs={24} sm={12} xl={8}>
      <div className={styles.card}>
        <Statistic
          title="Средний чек"
          value={kpi.averageBookingValue}
          formatter={formatMoney}
          prefix={<LineChartOutlined />}
        />
      </div>
    </Col>
    <Col xs={24} sm={12} xl={8}>
      <div className={styles.card}>
        <Statistic
          title="Выручка"
          value={kpi.totalRevenue}
          formatter={formatMoney}
          prefix={<DollarOutlined />}
        />
      </div>
    </Col>
    <Col xs={24} sm={12} xl={8}>
      <div className={styles.card}>
        <Statistic
          title="Потенциальная выручка"
          value={kpi.potentialRevenue}
          formatter={formatMoney}
          prefix={<RiseOutlined />}
        />
      </div>
    </Col>
  </Row>
);
