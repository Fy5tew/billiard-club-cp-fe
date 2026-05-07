import { useEffect, useState, type Dispatch, type SetStateAction } from 'react';
import type { SetURLSearchParams } from 'react-router';

type UseListPageFiltersOptions<TFilters> = {
  appliedFilters: TFilters;
  getDefaultFilters: () => TFilters;
  mapFiltersToSearchParams: (filters: TFilters) => URLSearchParams;
  setSearchParams: SetURLSearchParams;
};

type UseListPageFiltersResult<TFilters> = {
  draftFilters: TFilters;
  isFiltersModalOpen: boolean;
  setDraftFilters: Dispatch<SetStateAction<TFilters>>;
  updateAppliedFilters: (filters: TFilters) => void;
  handleFiltersApply: () => void;
  handleFiltersModalClose: () => void;
  handleFiltersModalOpen: () => void;
  handleFiltersReset: () => void;
};

export const useListPageFilters = <TFilters>({
  appliedFilters,
  getDefaultFilters,
  mapFiltersToSearchParams,
  setSearchParams,
}: UseListPageFiltersOptions<TFilters>): UseListPageFiltersResult<TFilters> => {
  const [draftFilters, setDraftFilters] = useState(appliedFilters);
  const [isFiltersModalOpen, setIsFiltersModalOpen] = useState(false);

  useEffect(() => {
    if (!isFiltersModalOpen) {
      setDraftFilters(appliedFilters);
    }
  }, [appliedFilters, isFiltersModalOpen]);

  const updateAppliedFilters = (filters: TFilters) => {
    setSearchParams(mapFiltersToSearchParams(filters), {
      replace: true,
    });
  };

  const handleFiltersModalOpen = () => {
    setDraftFilters(appliedFilters);
    setIsFiltersModalOpen(true);
  };

  const handleFiltersModalClose = () => {
    setIsFiltersModalOpen(false);
  };

  const handleFiltersApply = () => {
    updateAppliedFilters(draftFilters);
    setIsFiltersModalOpen(false);
  };

  const handleFiltersReset = () => {
    const nextFilters = getDefaultFilters();

    setDraftFilters(nextFilters);
    updateAppliedFilters(nextFilters);
    setIsFiltersModalOpen(false);
  };

  return {
    draftFilters,
    isFiltersModalOpen,
    setDraftFilters,
    updateAppliedFilters,
    handleFiltersApply,
    handleFiltersModalClose,
    handleFiltersModalOpen,
    handleFiltersReset,
  };
};
