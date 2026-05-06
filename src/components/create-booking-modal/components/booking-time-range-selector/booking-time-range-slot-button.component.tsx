import { Tooltip } from 'antd';
import type { FC, ReactNode } from 'react';

import styles from './booking-time-range-selector.styles.module.scss';

type BookingTimeRangeSlotButtonProps = {
  ariaLabel: string;
  className: string;
  disabled: boolean;
  tooltipStatus: string;
  slotLabel: string;
  onClick: () => void;
  onMouseEnter: () => void;
};

export const BookingTimeRangeSlotButton: FC<
  BookingTimeRangeSlotButtonProps
> = ({
  ariaLabel,
  className,
  disabled,
  onClick,
  onMouseEnter,
  slotLabel,
  tooltipStatus,
}) => {
  const tooltipTitle: ReactNode = (
    <div className={styles.tooltipContent}>
      <span>{slotLabel}</span>
      <strong>{tooltipStatus}</strong>
    </div>
  );

  return (
    <Tooltip title={tooltipTitle}>
      <button
        aria-label={ariaLabel}
        className={className}
        disabled={disabled}
        type="button"
        onMouseEnter={onMouseEnter}
        onClick={onClick}
      />
    </Tooltip>
  );
};
