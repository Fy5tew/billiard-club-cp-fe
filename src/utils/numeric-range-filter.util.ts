export const normalizeNumericRange = (
  minValue?: number,
  maxValue?: number,
): { minValue?: number; maxValue?: number } => {
  if (minValue !== undefined && maxValue !== undefined && minValue > maxValue) {
    return {
      minValue,
      maxValue: undefined,
    };
  }

  return {
    minValue,
    maxValue,
  };
};

export const isValidMinRangeValue = (
  nextMinValue: number | undefined,
  maxValue?: number,
): boolean => {
  return (
    nextMinValue === undefined ||
    maxValue === undefined ||
    nextMinValue <= maxValue
  );
};

export const isValidMaxRangeValue = (
  minValue: number | undefined,
  nextMaxValue?: number,
): boolean => {
  return (
    nextMaxValue === undefined ||
    minValue === undefined ||
    minValue <= nextMaxValue
  );
};
