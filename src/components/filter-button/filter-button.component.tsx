import { FilterOutlined } from '@ant-design/icons';
import { Badge, Button } from 'antd';
import type { ButtonProps } from 'antd';
import type { FC, ReactNode } from 'react';

import styles from './filter-button.styles.module.scss';

type FilterButtonProps = Pick<ButtonProps, 'onClick'> & {
  hasActiveFilters: boolean;
  children?: ReactNode;
};

export const FilterButton: FC<FilterButtonProps> = ({
  hasActiveFilters,
  children = 'Фильтры',
  onClick,
}) => {
  return (
    <Button
      className={styles.button}
      icon={
        <Badge dot={hasActiveFilters} offset={[-2, 2]}>
          <span className={styles.iconBadge}>
            <FilterOutlined />
          </span>
        </Badge>
      }
      onClick={onClick}
    >
      {children}
    </Button>
  );
};
