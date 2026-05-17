import { Button, Card, Flex, Typography } from 'antd';
import { useMemo, type FC } from 'react';
import { useNavigate, useSearchParams } from 'react-router';

import { useManageNewsTags } from '@/api/hooks/news/manage-news-tags.query';
import { useManageNews } from '@/api/hooks/news/manage-news.query';
import { usePublicNewsTags } from '@/api/hooks/news/public-news-tags.query';
import { usePublicNews } from '@/api/hooks/news/public-news.query';
import { NewsStatus, type NewsDto } from '@/api/types/news.types';
import { CardGridSkeleton } from '@/components/content-skeletons';
import { NewsFilters } from '@/components/news-filters';
import { NewsList } from '@/components/news-list';
import { NewsStatusTabs } from '@/components/news-status-tabs';
import { AppRoute } from '@/constants/app-route.constants';
import { useCurrentUserNewsPermissions } from '@/hooks/current-user-news-permissions.hook';

import styles from './news.styles.module.scss';
import {
  getNewsFiltersFromSearchParams,
  hasNewsAdditionalFilters,
  mapNewsFiltersToManageQuery,
  mapNewsFiltersToPublicQuery,
  mapNewsFiltersToSearchParams,
} from './news.utils';

export const NewsPage: FC = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const searchParamsString = searchParams.toString();
  const { canManageNews, canCreateNews, isRoleResolved } =
    useCurrentUserNewsPermissions();

  const filters = useMemo(
    () =>
      getNewsFiltersFromSearchParams(
        new URLSearchParams(searchParamsString),
        canManageNews,
      ),
    [canManageNews, searchParamsString],
  );
  const publicQueryParams = useMemo(
    () => mapNewsFiltersToPublicQuery(filters),
    [filters],
  );
  const manageQueryParams = useMemo(
    () => mapNewsFiltersToManageQuery(filters),
    [filters],
  );

  const publicNewsQuery = usePublicNews(
    publicQueryParams,
    isRoleResolved && !canManageNews,
  );
  const manageNewsQuery = useManageNews(
    manageQueryParams,
    isRoleResolved && canManageNews,
  );
  const publicTagsQuery = usePublicNewsTags(isRoleResolved && !canManageNews);
  const manageTagsQuery = useManageNewsTags(isRoleResolved && canManageNews);

  const listQuery = canManageNews ? manageNewsQuery : publicNewsQuery;
  const tagsQuery = canManageNews ? manageTagsQuery : publicTagsQuery;
  const newsList = listQuery.data ?? [];

  if (!isRoleResolved) {
    return (
      <Card className={styles.panel}>
        <div className={styles.content}>
          <div className={styles.scrollArea}>
            <CardGridSkeleton
              cardCount={6}
              cardHeight={360}
              grid={{ gutter: 16, xs: 1, sm: 1, md: 1, lg: 1, xl: 1, xxl: 1 }}
            />
          </div>
        </div>
      </Card>
    );
  }

  const updateFilters = (nextFilters: typeof filters) => {
    setSearchParams(mapNewsFiltersToSearchParams(nextFilters, canManageNews), {
      replace: true,
    });
  };

  const handleSearchChange = (search?: string) => {
    updateFilters({ ...filters, search });
  };

  const handleTagsChange = (tags: string[]) => {
    updateFilters({ ...filters, tags });
  };

  const handleStatusChange = (status: NewsStatus) => {
    updateFilters({ ...filters, status });
  };

  const handleNewsClick = (news: NewsDto) => {
    void navigate(AppRoute.NEWS_ITEM.replace(':id', news.id));
  };

  if (listQuery.isError && !listQuery.data) {
    return <h1>Не удалось загрузить новости</h1>;
  }

  const emptyText = canManageNews
    ? hasNewsAdditionalFilters(filters)
      ? 'По выбранным фильтрам ничего не найдено'
      : 'Новостей пока нет'
    : 'Пока нет опубликованных новостей';

  return (
    <Card className={styles.panel}>
      <div className={styles.toolbar}>
        {canManageNews ? (
          <div className={styles.header}>
            <Typography.Title level={2} className={styles.title}>
              Новости клуба
            </Typography.Title>
            <div className={styles.headerActions}>
              <NewsFilters
                search={filters.search}
                selectedTags={filters.tags}
                tags={tagsQuery.data ?? []}
                isTagsLoading={tagsQuery.isFetching}
                onSearchChange={handleSearchChange}
                onTagsChange={handleTagsChange}
              />
              {canCreateNews && (
                <Button
                  type="primary"
                  onClick={() => navigate(AppRoute.CREATE_NEWS)}
                >
                  Создать новость
                </Button>
              )}
            </div>
          </div>
        ) : (
          <Flex align="flex-start" justify="space-between" gap="large">
            <Typography.Title level={2}>Новости клуба</Typography.Title>
            <NewsFilters
              isCompact
              search={filters.search}
              selectedTags={filters.tags}
              tags={tagsQuery.data ?? []}
              isTagsLoading={tagsQuery.isFetching}
              onSearchChange={handleSearchChange}
              onTagsChange={handleTagsChange}
            />
          </Flex>
        )}
        {canManageNews && (
          <div className={styles.tabs}>
            <NewsStatusTabs
              value={filters.status}
              onChange={handleStatusChange}
            />
          </div>
        )}
      </div>
      <div className={styles.content}>
        <div className={styles.scrollArea}>
          <NewsList
            news={newsList}
            emptyText={emptyText}
            isLoading={listQuery.isFetching}
            onNewsClick={handleNewsClick}
          />
        </div>
      </div>
    </Card>
  );
};
