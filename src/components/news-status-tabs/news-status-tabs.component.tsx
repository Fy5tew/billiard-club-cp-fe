import { Tabs, type TabsProps } from 'antd';
import type { FC } from 'react';

import { NewsStatus } from '@/api/types/news.types';
import { newsStatusToText } from '@/utils/news-status-to-text.util';

import type { NewsStatusTabsProps } from './news-status-tabs.types';

const NEWS_STATUS_TABS: TabsProps['items'] = [
  {
    key: NewsStatus.Published,
    label: 'Опубликованные',
  },
  {
    key: NewsStatus.Review,
    label: 'На ревью',
  },
  {
    key: NewsStatus.Draft,
    label: 'Черновики',
  },
];

export const NewsStatusTabs: FC<NewsStatusTabsProps> = ({
  value,
  onChange,
}) => {
  const handleChange = (status: string) => {
    onChange(status as NewsStatus);
  };

  return (
    <Tabs
      items={NEWS_STATUS_TABS}
      activeKey={value}
      aria-label={newsStatusToText(value)}
      onChange={handleChange}
    />
  );
};
