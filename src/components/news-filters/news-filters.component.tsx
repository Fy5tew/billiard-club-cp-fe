import { Input, Select } from 'antd';
import { useEffect, useState, type FC } from 'react';

import styles from './news-filters.styles.module.scss';
import type { NewsFiltersProps } from './news-filters.types';

export const NewsFilters: FC<NewsFiltersProps> = ({
  search,
  selectedTags,
  tags,
  isTagsLoading = false,
  isCompact = false,
  onSearchChange,
  onTagsChange,
}) => {
  const [searchValue, setSearchValue] = useState(search ?? '');
  const tagOptions = tags.map((tag) => ({ label: tag, value: tag }));

  useEffect(() => {
    setSearchValue(search ?? '');
  }, [search]);

  const handleSearch = (value: string) => {
    const nextSearch = value.trim();
    onSearchChange(nextSearch || undefined);
  };

  const handleSearchChange = (value: string) => {
    setSearchValue(value);

    if (!value.trim()) {
      onSearchChange(undefined);
    }
  };

  return (
    <div
      className={
        isCompact ? `${styles.filters} ${styles.compact}` : styles.filters
      }
    >
      <Input.Search
        allowClear
        className={styles.search}
        value={searchValue}
        enterButton="Найти"
        placeholder="Поиск по новостям"
        onChange={(event) => handleSearchChange(event.target.value)}
        onSearch={handleSearch}
      />
      <Select
        allowClear
        className={styles.tags}
        mode="multiple"
        loading={isTagsLoading}
        maxTagCount="responsive"
        options={tagOptions}
        placeholder="Теги"
        value={selectedTags}
        onChange={onTagsChange}
      />
    </div>
  );
};
