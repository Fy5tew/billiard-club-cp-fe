import {
  BilliardTableStatus,
  BilliardTableType,
} from '@/api/types/billiard-tables.types';
import { billiardTableStatusToText } from '@/utils/billiard-table-status-to-text.util';
import { billiardTableTypeToText } from '@/utils/billiard-table-type-to-text.util';

export const TYPE_OPTIONS = Object.values(BilliardTableType).map((value) => ({
  value,
  label: billiardTableTypeToText(value),
}));

export const STATUS_OPTIONS = Object.values(BilliardTableStatus).map(
  (value) => ({
    value,
    label: billiardTableStatusToText(value),
  }),
);
