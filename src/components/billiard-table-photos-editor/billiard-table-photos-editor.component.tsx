import {
  ArrowLeftOutlined,
  ArrowRightOutlined,
  DeleteOutlined,
  FileImageOutlined,
  UploadOutlined,
} from '@ant-design/icons';
import { Button, Image, Tooltip, Typography, Upload } from 'antd';
import { useRef, type FC } from 'react';

import styles from './billiard-table-photos-editor.styles.module.scss';
import type {
  BilliardTablePhotosEditorProps,
  BilliardTablePhotoUploadChangeHandler,
} from './billiard-table-photos-editor.types';

export const BilliardTablePhotosEditor: FC<BilliardTablePhotosEditorProps> = ({
  items,
  isDisabled = false,
  onUpload,
  onDelete,
  onMoveBackward,
  onMoveForward,
}) => {
  const processedUploadUidsRef = useRef<Set<string>>(new Set());

  const handleUploadChange: BilliardTablePhotoUploadChangeHandler = ({
    fileList,
  }) => {
    const nextFiles = fileList
      .filter((file) => {
        if (processedUploadUidsRef.current.has(file.uid)) {
          return false;
        }

        processedUploadUidsRef.current.add(file.uid);

        return true;
      })
      .map((file) => file.originFileObj)
      .filter((file): file is NonNullable<typeof file> => !!file);

    if (!nextFiles.length) {
      return;
    }

    onUpload(nextFiles);
  };

  return (
    <div className={styles.editor}>
      <div className={styles.toolbar}>
        <Upload
          multiple
          accept="image/*"
          fileList={[]}
          showUploadList={false}
          beforeUpload={() => false}
          disabled={isDisabled}
          onChange={handleUploadChange}
        >
          <Button
            type="primary"
            icon={<UploadOutlined />}
            disabled={isDisabled}
          >
            Загрузить фотографии
          </Button>
        </Upload>

        <Typography.Text className={styles.hint}>
          Первая фотография станет главной. Изменения применятся после
          сохранения формы.
        </Typography.Text>
      </div>

      {items.length ? (
        <div className={styles.grid}>
          {items.map((item, index) => (
            <div key={item.key} className={styles.card}>
              <div className={styles.cover}>
                <div className={styles.preview}>
                  <Image
                    className={styles.image}
                    src={item.photoUrl}
                    alt={item.photoFilename}
                  />
                </div>

                <div className={styles.badges}>
                  {index === 0 && (
                    <Typography.Text className={styles.primaryBadge}>
                      Главная
                    </Typography.Text>
                  )}
                  <Typography.Text className={styles.stateBadge}>
                    {item.kind === 'new' ? 'Новая' : 'Текущая'}
                  </Typography.Text>
                </div>

                <div className={styles.actions}>
                  <Tooltip title="Сдвинуть влево">
                    <Button
                      icon={<ArrowLeftOutlined />}
                      type="default"
                      size="small"
                      disabled={isDisabled || index === 0}
                      onClick={() => onMoveBackward(item.key)}
                    />
                  </Tooltip>
                  <Tooltip title="Сдвинуть вправо">
                    <Button
                      icon={<ArrowRightOutlined />}
                      type="default"
                      size="small"
                      disabled={isDisabled || index === items.length - 1}
                      onClick={() => onMoveForward(item.key)}
                    />
                  </Tooltip>
                  <Tooltip title="Удалить фотографию">
                    <Button
                      danger
                      type="default"
                      icon={<DeleteOutlined />}
                      size="small"
                      disabled={isDisabled}
                      onClick={() => onDelete(item.key)}
                    />
                  </Tooltip>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className={styles.emptyState}>
          <div className={styles.placeholder}>
            <FileImageOutlined className={styles.placeholderIcon} />
            <Typography.Text type="secondary">
              Фотографии для этого стола пока не выбраны
            </Typography.Text>
          </div>
        </div>
      )}
    </div>
  );
};
