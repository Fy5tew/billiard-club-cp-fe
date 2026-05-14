export type NewsFiltersProps = {
  search?: string;
  selectedTags: string[];
  tags: string[];
  isTagsLoading?: boolean;
  isCompact?: boolean;
  onSearchChange: (search?: string) => void;
  onTagsChange: (tags: string[]) => void;
};
