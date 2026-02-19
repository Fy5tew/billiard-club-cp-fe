import {
  Button,
  Card,
  Flex,
  List,
  Tabs,
  Typography,
  type TabsProps,
} from 'antd';
import { useState, type FC } from 'react';
import { useNavigate } from 'react-router';

import { useBilliardTables } from '@/api/hooks/billiard_tables/billiard-tables.query';
import {
  BilliardTableStatus,
  type BilliardTableResponseBody,
} from '@/api/types/billiard-tables.types';
import { BilliardTableCard } from '@/components/billiard-table-card';
import { Loader } from '@/components/loader';
import { AppRoute } from '@/constants/app-route.constants';
import { useCurrentUserBilliardTablesPermissions } from '@/hooks/current-user-billiard-tables-permissions.hook';
import { billiardTableStatusToText } from '@/utils/billiard-table-status-to-text.util';

import styles from './billiard-tables.styles.module.scss';

const TABS: TabsProps['items'] = [
  {
    key: BilliardTableStatus.Maintenance,
    label: billiardTableStatusToText(BilliardTableStatus.Maintenance),
  },
  {
    key: BilliardTableStatus.Blocked,
    label: billiardTableStatusToText(BilliardTableStatus.Blocked),
  },
  {
    key: BilliardTableStatus.Available,
    label: billiardTableStatusToText(BilliardTableStatus.Available),
  },
];

export const BilliardTablesPage: FC = () => {
  const navigate = useNavigate();
  const { data: tables, isPending, isError } = useBilliardTables();
  const { canCreateTable, canViewBlockedTables } =
    useCurrentUserBilliardTablesPermissions();
  const [selectedTab, setSelectedTab] = useState<BilliardTableStatus>(
    BilliardTableStatus.Available,
  );

  const handleCreateButtonClick = () => {
    void navigate(AppRoute.CREATE_BILLIARD_TABLE);
  };

  const handleCardClick = ({ id }: BilliardTableResponseBody) => {
    void navigate(AppRoute.BILLIARD_TABLE.replace(':id', id));
  };

  const handleTabChange = (newTab: string) => {
    setSelectedTab(newTab as BilliardTableStatus);
  };

  if (isPending) {
    return <Loader />;
  }

  if (isError) {
    return <h1>Something went wrong</h1>;
  }

  const filteredTables = tables.filter(({ status }) => status === selectedTab);

  return (
    <Card
      className={styles.panel}
      styles={{
        body: { height: '100%', display: 'flex', flexDirection: 'column' },
      }}
    >
      <Flex justify="space-between" gap="large">
        <Typography.Title>
          {canViewBlockedTables ? 'Бильярдные столы' : 'Доступные столы'}
        </Typography.Title>
        {canCreateTable && (
          <Button onClick={handleCreateButtonClick}>Создать стол</Button>
        )}
      </Flex>
      {canViewBlockedTables && (
        <Tabs items={TABS} activeKey={selectedTab} onChange={handleTabChange} />
      )}
      {!filteredTables.length ? (
        <Flex align="center" justify="center" flex={1}>
          <Typography.Title level={3}>Список столов пуст</Typography.Title>
        </Flex>
      ) : (
        <div
          style={{
            flex: 1,
            overflowY: 'auto',
            overflowX: 'hidden',
            padding: '4px',
          }}
        >
          <List
            grid={{
              gutter: 16,
              xs: 1,
              sm: 2,
              md: 2,
              lg: 3,
              xl: 3,
              xxl: 3,
            }}
            dataSource={filteredTables}
            renderItem={(table) => (
              <List.Item>
                <BilliardTableCard table={table} onClick={handleCardClick} />
              </List.Item>
            )}
          />
        </div>
      )}
    </Card>
  );
};
