import { BilliardTableType } from '@/api/types/billiard-tables.types';

export const billiardTableTypeToText = (type: BilliardTableType): string => {
  return {
    [BilliardTableType.POOL]: 'Пул',
    [BilliardTableType.RUSSIAN_BILLIARDS]: 'Русский бильярд',
    [BilliardTableType.ENGLISH_BILLIARDS]: 'Английский бильярд',
    [BilliardTableType.SNOOKER]: 'Снукер',
    [BilliardTableType.CAROM]: 'Карром',
  }[type];
};
