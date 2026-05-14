import type { TiptapJsonContent } from '@/api/types/news.types';

export type NewsEditorProps = {
  value: TiptapJsonContent;
  isDisabled?: boolean;
  className?: string;
  isExpanded?: boolean;
  onChange: (value: TiptapJsonContent) => void;
  onToggleExpand?: () => void;
};
