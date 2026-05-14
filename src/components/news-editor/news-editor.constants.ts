import Link from '@tiptap/extension-link';
import { Table } from '@tiptap/extension-table';
import TableCell from '@tiptap/extension-table-cell';
import TableHeader from '@tiptap/extension-table-header';
import TableRow from '@tiptap/extension-table-row';
import Underline from '@tiptap/extension-underline';
import StarterKit from '@tiptap/starter-kit';

export const EMPTY_NEWS_CONTENT = {
  type: 'doc',
  content: [
    {
      type: 'paragraph',
    },
  ],
};

const createNewsEditorExtensions = (isReadonly = false) => [
  StarterKit.configure({
    heading: {
      levels: [2, 3],
    },
  }),
  Link.configure({
    autolink: isReadonly,
    linkOnPaste: true,
    openOnClick: isReadonly,
    enableClickSelection: false,
  }),
  Underline,
  Table.configure({
    resizable: false,
  }),
  TableRow,
  TableHeader,
  TableCell,
];

export const newsEditorExtensions = createNewsEditorExtensions();

export const newsContentViewerExtensions = createNewsEditorExtensions(true);
