import {
  ArrowDownOutlined,
  ArrowLeftOutlined,
  ArrowRightOutlined,
  ArrowUpOutlined,
  BoldOutlined,
  BorderTopOutlined,
  DeleteOutlined,
  FullscreenExitOutlined,
  FullscreenOutlined,
  ItalicOutlined,
  LinkOutlined,
  MinusOutlined,
  OrderedListOutlined,
  RedoOutlined,
  SettingOutlined,
  StrikethroughOutlined,
  TableOutlined,
  UnderlineOutlined,
  UndoOutlined,
  UnorderedListOutlined,
} from '@ant-design/icons';
import { EditorContent, useEditor, useEditorState } from '@tiptap/react';
import type { MenuProps } from 'antd';
import {
  Button,
  Checkbox,
  Dropdown,
  Form,
  Input,
  InputNumber,
  Modal,
  Tooltip,
} from 'antd';
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type FC,
} from 'react';

import { newsEditorExtensions } from './news-editor.constants';
import styles from './news-editor.styles.module.scss';
import type { NewsEditorProps } from './news-editor.types';

type TableFormState = {
  rows: number;
  cols: number;
  withHeaderRow: boolean;
};

type EditorToolbarState = {
  isBold: boolean;
  isItalic: boolean;
  isUnderline: boolean;
  isStrike: boolean;
  isHeading2: boolean;
  isHeading3: boolean;
  isBulletList: boolean;
  isOrderedList: boolean;
  isBlockquote: boolean;
  isLink: boolean;
  canOpenLinkModal: boolean;
  isTable: boolean;
  hasHeaderRow: boolean;
  currentRowIndex: number;
  rows: number;
  cols: number;
  firstRowTextPos: number;
  canUndo: boolean;
  canRedo: boolean;
  canDeleteRow: boolean;
  canDeleteColumn: boolean;
  canDeleteTable: boolean;
};

type TableContext = {
  rows: number;
  cols: number;
  hasHeaderRow: boolean;
  currentRowIndex: number;
  firstRowTextPos: number;
};

const DEFAULT_TABLE_FORM: TableFormState = {
  rows: 3,
  cols: 3,
  withHeaderRow: true,
};

const EMPTY_EDITOR_STATE: EditorToolbarState = {
  isBold: false,
  isItalic: false,
  isUnderline: false,
  isStrike: false,
  isHeading2: false,
  isHeading3: false,
  isBulletList: false,
  isOrderedList: false,
  isBlockquote: false,
  isLink: false,
  canOpenLinkModal: false,
  isTable: false,
  hasHeaderRow: false,
  currentRowIndex: -1,
  rows: 0,
  cols: 0,
  firstRowTextPos: -1,
  canUndo: false,
  canRedo: false,
  canDeleteRow: false,
  canDeleteColumn: false,
  canDeleteTable: false,
};

const sanitizeUrl = (value: string) => {
  const normalizedValue = value.trim();

  if (!normalizedValue) {
    return '';
  }

  if (/^https?:\/\//i.test(normalizedValue)) {
    return normalizedValue;
  }

  return `https://${normalizedValue}`;
};

const isValidIpV4 = (hostname: string) =>
  /^\d{1,3}(\.\d{1,3}){3}$/.test(hostname) &&
  hostname.split('.').every((part) => Number(part) >= 0 && Number(part) <= 255);

const isValidHostname = (hostname: string) => {
  const normalizedHostname = hostname.trim().toLowerCase();

  if (!normalizedHostname) {
    return false;
  }

  if (normalizedHostname === 'localhost' || isValidIpV4(normalizedHostname)) {
    return true;
  }

  if (!normalizedHostname.includes('.')) {
    return false;
  }

  return normalizedHostname
    .split('.')
    .every(
      (segment) =>
        segment.length > 0 &&
        segment.length <= 63 &&
        /^[a-z0-9-]+$/i.test(segment) &&
        !segment.startsWith('-') &&
        !segment.endsWith('-'),
    );
};

const getAnchorElement = (
  target: EventTarget | null,
): HTMLAnchorElement | null => {
  if (target instanceof HTMLAnchorElement) {
    return target;
  }

  if (target instanceof HTMLElement) {
    return target.closest('a');
  }

  if (target instanceof Text) {
    return target.parentElement?.closest('a') ?? null;
  }

  return null;
};

const clearStoredLinkMark = (
  editor: NonNullable<ReturnType<typeof useEditor>>,
) => {
  const linkMark = editor.state.schema.marks.link;

  if (!linkMark) {
    return;
  }

  editor.view.dispatch(editor.state.tr.removeStoredMark(linkMark));
};

const getTableContext = (
  editor: NonNullable<ReturnType<typeof useEditor>>,
): TableContext | null => {
  const selectionFrom = editor.state.selection.from;
  const { $from } = editor.state.selection;

  let tableDepth = -1;
  let tablePos = -1;

  for (let depth = $from.depth; depth >= 0; depth -= 1) {
    const node = $from.node(depth);

    if (node.type.name !== 'table') {
      continue;
    }

    tableDepth = depth;
    tablePos = $from.before(depth);
    break;
  }

  if (tableDepth === -1 || tablePos === -1) {
    return null;
  }

  const tableNode = $from.node(tableDepth);
  const firstRowNode = tableNode.firstChild;
  const hasHeaderRow =
    Boolean(firstRowNode?.childCount) &&
    firstRowNode!.content.content.every(
      (cellNode) => cellNode.type.name === 'tableHeader',
    );

  let currentRowIndex = -1;
  let firstRowTextPos = -1;
  let rowPos = tablePos + 1;

  for (let rowIndex = 0; rowIndex < tableNode.childCount; rowIndex += 1) {
    const rowNode = tableNode.child(rowIndex);
    const rowEnd = rowPos + rowNode.nodeSize - 1;

    if (rowIndex === 0 && rowNode.childCount > 0) {
      firstRowTextPos = rowPos + 2;
    }

    if (selectionFrom >= rowPos && selectionFrom <= rowEnd) {
      currentRowIndex = rowIndex;
    }

    rowPos += rowNode.nodeSize;
  }

  return {
    rows: tableNode.childCount,
    cols: firstRowNode?.childCount ?? 0,
    hasHeaderRow,
    currentRowIndex,
    firstRowTextPos,
  };
};

export const NewsEditor: FC<NewsEditorProps> = ({
  value,
  isDisabled = false,
  className,
  isExpanded = false,
  onChange,
  onToggleExpand,
}) => {
  const [isLinkModalOpen, setIsLinkModalOpen] = useState(false);
  const [linkValue, setLinkValue] = useState('');
  const [linkError, setLinkError] = useState('');
  const [isTableModalOpen, setIsTableModalOpen] = useState(false);
  const [tableForm, setTableForm] =
    useState<TableFormState>(DEFAULT_TABLE_FORM);
  const savedSelectionRef = useRef<{ from: number; to: number } | null>(null);

  const editor = useEditor({
    extensions: newsEditorExtensions,
    content: value,
    editable: !isDisabled,
    immediatelyRender: false,
    editorProps: {
      attributes: {
        class: styles.proseMirror,
      },
      handleDOMEvents: {
        click: (_view, event) => {
          if (isDisabled || !getAnchorElement(event.target)) {
            return false;
          }

          event.preventDefault();
          return true;
        },
      },
    },
    onBlur: ({ editor: currentEditor }) => {
      onChange(currentEditor.getJSON());
    },
    onUpdate: ({ editor: currentEditor }) => {
      onChange(currentEditor.getJSON());
    },
  });

  useEffect(() => {
    if (!editor) {
      return;
    }

    const currentContent = editor.getJSON();

    if (JSON.stringify(currentContent) === JSON.stringify(value)) {
      return;
    }

    editor.commands.setContent(value, { emitUpdate: false });
  }, [editor, value]);

  const editorState =
    useEditorState<EditorToolbarState>({
      editor,
      selector: ({ editor: currentEditor }) => {
        if (!currentEditor) {
          return EMPTY_EDITOR_STATE;
        }

        const tableContext = getTableContext(currentEditor);

        return {
          isBold: currentEditor.isActive('bold'),
          isItalic: currentEditor.isActive('italic'),
          isUnderline: currentEditor.isActive('underline'),
          isStrike: currentEditor.isActive('strike'),
          isHeading2: currentEditor.isActive('heading', { level: 2 }),
          isHeading3: currentEditor.isActive('heading', { level: 3 }),
          isBulletList: currentEditor.isActive('bulletList'),
          isOrderedList: currentEditor.isActive('orderedList'),
          isBlockquote: currentEditor.isActive('blockquote'),
          isLink: currentEditor.isActive('link'),
          canOpenLinkModal:
            currentEditor.isActive('link') ||
            !currentEditor.state.selection.empty,
          isTable: currentEditor.isActive('table'),
          hasHeaderRow: tableContext?.hasHeaderRow ?? false,
          currentRowIndex: tableContext?.currentRowIndex ?? -1,
          rows: tableContext?.rows ?? 0,
          cols: tableContext?.cols ?? 0,
          firstRowTextPos: tableContext?.firstRowTextPos ?? -1,
          canUndo: currentEditor.can().chain().focus().undo().run(),
          canRedo: currentEditor.can().chain().focus().redo().run(),
          canDeleteRow: currentEditor.can().chain().focus().deleteRow().run(),
          canDeleteColumn: currentEditor
            .can()
            .chain()
            .focus()
            .deleteColumn()
            .run(),
          canDeleteTable: currentEditor
            .can()
            .chain()
            .focus()
            .deleteTable()
            .run(),
        };
      },
    }) ?? EMPTY_EDITOR_STATE;

  const rootClassName = [
    styles.editor,
    isExpanded ? styles.editorExpanded : '',
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ');

  const runCommand = useCallback(
    (command: () => void) => () => {
      if (!editor || isDisabled) {
        return;
      }

      command();
    },
    [editor, isDisabled],
  );

  const openLinkModal = () => {
    if (!editor || isDisabled || !editorState.canOpenLinkModal) {
      return;
    }

    const { from, to } = editor.state.selection;
    savedSelectionRef.current = { from, to };

    const activeHref = editor.getAttributes('link').href;
    setLinkValue(typeof activeHref === 'string' ? activeHref : '');
    setLinkError('');
    setIsLinkModalOpen(true);
  };

  const closeLinkModal = () => {
    setIsLinkModalOpen(false);
    setLinkValue('');
    setLinkError('');
    savedSelectionRef.current = null;
  };

  const removeLink = () => {
    if (!editor) {
      return;
    }

    let chain = editor.chain().focus();

    if (savedSelectionRef.current) {
      chain = chain.setTextSelection(savedSelectionRef.current);
    }

    chain.extendMarkRange('link').unsetLink().run();
    clearStoredLinkMark(editor);
    closeLinkModal();
  };

  const submitLink = () => {
    if (!editor) {
      return;
    }

    const sanitizedUrl = sanitizeUrl(linkValue);

    if (!sanitizedUrl) {
      setLinkError('Введите ссылку');
      return;
    }

    let parsedUrl: URL;

    try {
      parsedUrl = new URL(sanitizedUrl);
    } catch {
      setLinkError('Введите корректную ссылку');
      return;
    }

    if (!['http:', 'https:'].includes(parsedUrl.protocol)) {
      setLinkError('Ссылка должна начинаться с http:// или https://');
      return;
    }

    if (!isValidHostname(parsedUrl.hostname)) {
      setLinkError('Введите корректную ссылку');
      return;
    }

    let chain = editor.chain().focus();

    if (savedSelectionRef.current) {
      chain = chain.setTextSelection(savedSelectionRef.current);
    }

    chain.extendMarkRange('link').setLink({ href: sanitizedUrl }).run();

    if (savedSelectionRef.current) {
      editor.commands.setTextSelection(savedSelectionRef.current.to);
    }

    clearStoredLinkMark(editor);
    closeLinkModal();
  };

  const openTableModal = () => {
    if (!editor || isDisabled || editorState.isTable) {
      return;
    }

    setTableForm(DEFAULT_TABLE_FORM);
    setIsTableModalOpen(true);
  };

  const closeTableModal = () => {
    setIsTableModalOpen(false);
    setTableForm(DEFAULT_TABLE_FORM);
  };

  const submitTable = () => {
    if (!editor) {
      return;
    }

    const rows = tableForm.withHeaderRow ? tableForm.rows + 1 : tableForm.rows;

    editor
      .chain()
      .focus()
      .insertTable({
        rows,
        cols: tableForm.cols,
        withHeaderRow: tableForm.withHeaderRow,
      })
      .run();

    closeTableModal();
  };

  const handleDeleteRow = runCommand(() => {
    if (!editor) {
      return;
    }

    if (editorState.hasHeaderRow && editorState.currentRowIndex === 0) {
      return;
    }

    if (editorState.rows <= 1) {
      editor.chain().focus().deleteTable().run();
      return;
    }

    if (editorState.hasHeaderRow && editorState.rows <= 2) {
      editor.chain().focus().deleteTable().run();
      return;
    }

    editor.chain().focus().deleteRow().run();
  });

  const handleDeleteColumn = runCommand(() => {
    if (!editor) {
      return;
    }

    if (editorState.cols <= 1) {
      editor.chain().focus().deleteTable().run();
      return;
    }

    editor.chain().focus().deleteColumn().run();
  });

  const handleToggleHeader = runCommand(() => {
    if (!editor || editorState.firstRowTextPos < 0) {
      return;
    }

    if (editorState.hasHeaderRow) {
      editor
        .chain()
        .focus()
        .setTextSelection(editorState.firstRowTextPos)
        .deleteRow()
        .run();
      return;
    }

    editor
      .chain()
      .focus()
      .setTextSelection(editorState.firstRowTextPos)
      .addRowBefore()
      .run();

    const updatedContext = getTableContext(editor);

    if (!updatedContext || updatedContext.firstRowTextPos < 0) {
      return;
    }

    editor
      .chain()
      .focus()
      .setTextSelection(updatedContext.firstRowTextPos)
      .toggleHeaderRow()
      .run();
  });

  const tableMenuItems = useMemo<MenuProps['items']>(
    () => [
      {
        key: 'toggle-header',
        icon: <BorderTopOutlined />,
        label: editorState.hasHeaderRow
          ? 'Убрать заголовок'
          : 'Добавить заголовок',
        onClick: handleToggleHeader,
      },
      {
        type: 'divider',
      },
      {
        key: 'row-before',
        icon: <ArrowUpOutlined />,
        label: 'Добавить строку выше',
        disabled: editorState.hasHeaderRow && editorState.currentRowIndex === 0,
        onClick: runCommand(() => {
          editor?.chain().focus().addRowBefore().run();
        }),
      },
      {
        key: 'row-after',
        icon: <ArrowDownOutlined />,
        label: 'Добавить строку ниже',
        onClick: runCommand(() => {
          editor?.chain().focus().addRowAfter().run();
        }),
      },
      {
        key: 'row-delete',
        icon: <DeleteOutlined />,
        label: 'Удалить строку',
        disabled:
          !editorState.canDeleteRow ||
          (editorState.hasHeaderRow && editorState.currentRowIndex === 0),
        danger: true,
        onClick: handleDeleteRow,
      },
      {
        type: 'divider',
      },
      {
        key: 'column-before',
        icon: <ArrowLeftOutlined />,
        label: 'Добавить столбец слева',
        onClick: runCommand(() => {
          editor?.chain().focus().addColumnBefore().run();
        }),
      },
      {
        key: 'column-after',
        icon: <ArrowRightOutlined />,
        label: 'Добавить столбец справа',
        onClick: runCommand(() => {
          editor?.chain().focus().addColumnAfter().run();
        }),
      },
      {
        key: 'column-delete',
        icon: <DeleteOutlined />,
        label: 'Удалить столбец',
        disabled: !editorState.canDeleteColumn,
        danger: true,
        onClick: handleDeleteColumn,
      },
      {
        type: 'divider',
      },
      {
        key: 'table-delete',
        icon: <DeleteOutlined />,
        label: 'Удалить таблицу',
        disabled: !editorState.canDeleteTable,
        danger: true,
        onClick: runCommand(() => {
          editor?.chain().focus().deleteTable().run();
        }),
      },
    ],
    [
      editor,
      editorState.canDeleteColumn,
      editorState.canDeleteRow,
      editorState.canDeleteTable,
      editorState.currentRowIndex,
      editorState.hasHeaderRow,
      handleDeleteColumn,
      handleDeleteRow,
      handleToggleHeader,
      runCommand,
    ],
  );

  if (!editor) {
    return null;
  }

  return (
    <>
      <div className={rootClassName}>
        <div className={styles.toolbar}>
          <div className={styles.toolbarMain}>
            <div className={styles.toolbarGroup}>
              <Tooltip title="Заголовок 2">
                <Button
                  type="text"
                  className={`${styles.toolbarButton} ${editorState.isHeading2 ? styles.activeButton : ''}`}
                  disabled={isDisabled}
                  icon={<span className={styles.headingTextIcon}>H2</span>}
                  onClick={runCommand(() => {
                    editor.chain().focus().toggleHeading({ level: 2 }).run();
                  })}
                />
              </Tooltip>

              <Tooltip title="Заголовок 3">
                <Button
                  type="text"
                  className={`${styles.toolbarButton} ${editorState.isHeading3 ? styles.activeButton : ''}`}
                  disabled={isDisabled}
                  icon={<span className={styles.headingTextIcon}>H3</span>}
                  onClick={runCommand(() => {
                    editor.chain().focus().toggleHeading({ level: 3 }).run();
                  })}
                />
              </Tooltip>
            </div>

            <div className={styles.toolbarGroup}>
              <Tooltip title="Жирный">
                <Button
                  type="text"
                  className={`${styles.toolbarButton} ${editorState.isBold ? styles.activeButton : ''}`}
                  disabled={isDisabled}
                  icon={<BoldOutlined />}
                  onClick={runCommand(() => {
                    editor.chain().focus().toggleBold().run();
                  })}
                />
              </Tooltip>

              <Tooltip title="Курсив">
                <Button
                  type="text"
                  className={`${styles.toolbarButton} ${editorState.isItalic ? styles.activeButton : ''}`}
                  disabled={isDisabled}
                  icon={<ItalicOutlined />}
                  onClick={runCommand(() => {
                    editor.chain().focus().toggleItalic().run();
                  })}
                />
              </Tooltip>

              <Tooltip title="Подчеркнутый">
                <Button
                  type="text"
                  className={`${styles.toolbarButton} ${editorState.isUnderline ? styles.activeButton : ''}`}
                  disabled={isDisabled}
                  icon={<UnderlineOutlined />}
                  onClick={runCommand(() => {
                    editor.chain().focus().toggleUnderline().run();
                  })}
                />
              </Tooltip>

              <Tooltip title="Зачеркнутый">
                <Button
                  type="text"
                  className={`${styles.toolbarButton} ${editorState.isStrike ? styles.activeButton : ''}`}
                  disabled={isDisabled}
                  icon={<StrikethroughOutlined />}
                  onClick={runCommand(() => {
                    editor.chain().focus().toggleStrike().run();
                  })}
                />
              </Tooltip>

              <Tooltip title="Ссылка">
                <Button
                  type="text"
                  className={`${styles.toolbarButton} ${editorState.isLink ? styles.activeButton : ''}`}
                  disabled={isDisabled || !editorState.canOpenLinkModal}
                  icon={<LinkOutlined />}
                  onClick={openLinkModal}
                />
              </Tooltip>
            </div>

            <div className={styles.toolbarGroup}>
              <Tooltip title="Маркированный список">
                <Button
                  type="text"
                  className={`${styles.toolbarButton} ${editorState.isBulletList ? styles.activeButton : ''}`}
                  disabled={isDisabled}
                  icon={<UnorderedListOutlined />}
                  onClick={runCommand(() => {
                    editor.chain().focus().toggleBulletList().run();
                  })}
                />
              </Tooltip>

              <Tooltip title="Нумерованный список">
                <Button
                  type="text"
                  className={`${styles.toolbarButton} ${editorState.isOrderedList ? styles.activeButton : ''}`}
                  disabled={isDisabled}
                  icon={<OrderedListOutlined />}
                  onClick={runCommand(() => {
                    editor.chain().focus().toggleOrderedList().run();
                  })}
                />
              </Tooltip>

              <Tooltip title="Цитата">
                <Button
                  type="text"
                  className={`${styles.toolbarButton} ${editorState.isBlockquote ? styles.activeButton : ''}`}
                  disabled={isDisabled}
                  icon={<span className={styles.quoteIcon}>“”</span>}
                  onClick={runCommand(() => {
                    editor.chain().focus().toggleBlockquote().run();
                  })}
                />
              </Tooltip>

              <Tooltip title="Разделитель">
                <Button
                  type="text"
                  className={styles.toolbarButton}
                  disabled={isDisabled}
                  icon={<MinusOutlined />}
                  onClick={runCommand(() => {
                    editor.chain().focus().setHorizontalRule().run();
                  })}
                />
              </Tooltip>

              {editorState.isTable ? (
                <Tooltip title="Управление таблицей">
                  <Dropdown
                    menu={{ items: tableMenuItems }}
                    trigger={['click']}
                  >
                    <Button
                      type="text"
                      className={`${styles.toolbarButton} ${styles.activeButton}`}
                      disabled={isDisabled}
                      icon={
                        <span className={styles.tableIcon}>
                          <TableOutlined />
                          <SettingOutlined
                            className={styles.tableIconChevron}
                          />
                        </span>
                      }
                    />
                  </Dropdown>
                </Tooltip>
              ) : (
                <Tooltip title="Вставить таблицу">
                  <Button
                    type="text"
                    className={styles.toolbarButton}
                    disabled={isDisabled}
                    icon={<TableOutlined />}
                    onClick={openTableModal}
                  />
                </Tooltip>
              )}
            </div>
          </div>

          <div className={styles.toolbarAside}>
            <div className={styles.toolbarGroup}>
              <Tooltip title="Отменить">
                <Button
                  type="text"
                  className={`${styles.toolbarButton} ${styles.secondaryButton}`}
                  disabled={isDisabled || !editorState.canUndo}
                  icon={<UndoOutlined />}
                  onClick={runCommand(() => {
                    editor.chain().focus().undo().run();
                  })}
                />
              </Tooltip>

              <Tooltip title="Повторить">
                <Button
                  type="text"
                  className={`${styles.toolbarButton} ${styles.secondaryButton}`}
                  disabled={isDisabled || !editorState.canRedo}
                  icon={<RedoOutlined />}
                  onClick={runCommand(() => {
                    editor.chain().focus().redo().run();
                  })}
                />
              </Tooltip>
            </div>

            {onToggleExpand && (
              <div
                className={`${styles.toolbarGroup} ${styles.toolbarExpandGroup}`}
              >
                <Tooltip
                  title={
                    isExpanded ? 'Свернуть редактор' : 'Развернуть редактор'
                  }
                >
                  <Button
                    type="text"
                    className={`${styles.toolbarButton} ${styles.secondaryButton}`}
                    disabled={isDisabled}
                    icon={
                      isExpanded ? (
                        <FullscreenExitOutlined />
                      ) : (
                        <FullscreenOutlined />
                      )
                    }
                    onClick={onToggleExpand}
                  />
                </Tooltip>
              </div>
            )}
          </div>
        </div>

        <div className={styles.viewport}>
          <div className={styles.content}>
            <div className={styles.editorContentShell}>
              <EditorContent editor={editor} />
            </div>
          </div>
        </div>
      </div>

      <Modal
        title="Ссылка"
        open={isLinkModalOpen}
        okText={editorState.isLink ? 'Обновить' : 'Сохранить'}
        cancelText="Отмена"
        onCancel={closeLinkModal}
        onOk={submitLink}
        footer={(_, { CancelBtn, OkBtn }) => (
          <>
            {editorState.isLink && (
              <Button danger type="text" onClick={removeLink}>
                Удалить ссылку
              </Button>
            )}
            <CancelBtn />
            <OkBtn />
          </>
        )}
      >
        <Form layout="vertical">
          <Form.Item
            label="Адрес ссылки"
            validateStatus={linkError ? 'error' : ''}
            help={linkError}
          >
            <Input
              autoFocus
              placeholder="https://example.com"
              value={linkValue}
              onChange={(event) => {
                setLinkValue(event.target.value);
                if (linkError) {
                  setLinkError('');
                }
              }}
              onPressEnter={(event) => {
                event.preventDefault();
                submitLink();
              }}
            />
          </Form.Item>
        </Form>
      </Modal>

      <Modal
        title="Вставить таблицу"
        open={isTableModalOpen}
        okText="Вставить"
        cancelText="Отмена"
        onCancel={closeTableModal}
        onOk={submitTable}
      >
        <div className={styles.tableModalFields}>
          <Form layout="vertical">
            <Form.Item label="Строки">
              <InputNumber
                min={1}
                max={20}
                value={tableForm.rows}
                className={styles.tableModalInput}
                onChange={(rowsValue) => {
                  setTableForm((current) => ({
                    ...current,
                    rows:
                      typeof rowsValue === 'number' ? rowsValue : current.rows,
                  }));
                }}
              />
            </Form.Item>

            <Form.Item label="Столбцы">
              <InputNumber
                min={1}
                max={12}
                value={tableForm.cols}
                className={styles.tableModalInput}
                onChange={(colsValue) => {
                  setTableForm((current) => ({
                    ...current,
                    cols:
                      typeof colsValue === 'number' ? colsValue : current.cols,
                  }));
                }}
              />
            </Form.Item>

            <Checkbox
              checked={tableForm.withHeaderRow}
              onChange={(event) => {
                setTableForm((current) => ({
                  ...current,
                  withHeaderRow: event.target.checked,
                }));
              }}
            >
              Добавить заголовок таблицы
            </Checkbox>
          </Form>
        </div>
      </Modal>
    </>
  );
};
