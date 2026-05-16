type MatchResultValues = {
  scoreA?: number;
  scoreB?: number;
};

export const validateMatchResult = (
  values: MatchResultValues,
): string | null => {
  if (values.scoreA === undefined || values.scoreB === undefined) {
    return 'Укажите счёт обоих участников';
  }

  if (!Number.isInteger(values.scoreA) || !Number.isInteger(values.scoreB)) {
    return 'Счёт должен быть целым числом';
  }

  if (values.scoreA < 0 || values.scoreB < 0) {
    return 'Счёт не может быть отрицательным';
  }

  if (values.scoreA === values.scoreB) {
    return 'Ничья запрещена';
  }

  return null;
};
