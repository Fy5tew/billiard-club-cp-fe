export type NewsCoverUploadProps = {
  value: File | string | null;
  isDisabled?: boolean;
  onChange: (value: File | null) => void;
  onDelete: () => void;
};
