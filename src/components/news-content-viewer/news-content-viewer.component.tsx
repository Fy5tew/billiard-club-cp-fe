import { EditorContent, useEditor } from '@tiptap/react';
import { useEffect, type FC } from 'react';

import type { TiptapJsonContent } from '@/api/types/news.types';
import { newsContentViewerExtensions } from '@/components/news-editor/news-editor.constants';

import styles from './news-content-viewer.styles.module.scss';
import type { NewsContentViewerProps } from './news-content-viewer.types';

export const NewsContentViewer: FC<NewsContentViewerProps> = ({ content }) => {
  const editor = useEditor({
    extensions: newsContentViewerExtensions,
    content,
    editable: false,
    immediatelyRender: false,
  });

  useEffect(() => {
    editor?.commands.setContent(content as TiptapJsonContent);
  }, [content, editor]);

  if (!editor) {
    return null;
  }

  return <EditorContent className={styles.viewer} editor={editor} />;
};
