import {
  DeleteOutlined,
  FileImageOutlined,
  UploadOutlined,
} from '@ant-design/icons';
import { Button, Image, Tooltip, Typography, Upload } from 'antd';
import { useEffect, useState, type FC } from 'react';

import styles from './news-cover-upload.styles.module.scss';
import type { NewsCoverUploadProps } from './news-cover-upload.types';

export const NewsCoverUpload: FC<NewsCoverUploadProps> = ({
  value,
  isDisabled = false,
  onChange,
  onDelete,
}) => {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const coverImageUrl =
    previewUrl ?? (typeof value === 'string' ? value : null);

  useEffect(() => {
    if (value instanceof File) {
      const objectUrl = URL.createObjectURL(value);

      setPreviewUrl(objectUrl);

      return () => {
        URL.revokeObjectURL(objectUrl);
      };
    }

    setPreviewUrl(null);
  }, [value]);

  return (
    <div className={styles.upload}>
      <div className={styles.cover}>
        <div className={styles.preview}>
          {coverImageUrl ? (
            <Image className={styles.image} src={coverImageUrl} preview />
          ) : (
            <div className={styles.placeholder}>
              <FileImageOutlined className={styles.placeholderIcon} />
              <Typography.Text type="secondary">
                Обложка не добавлена
              </Typography.Text>
            </div>
          )}
        </div>

        <div className={styles.actions}>
          <Upload
            accept="image/*"
            beforeUpload={() => false}
            disabled={isDisabled}
            fileList={[]}
            showUploadList={false}
            onChange={({ fileList }) => {
              const file = fileList.at(-1)?.originFileObj;

              if (file) {
                onChange(file);
              }
            }}
          >
            <Tooltip title="Загрузить обложку">
              <Button
                icon={<UploadOutlined />}
                type="default"
                size="small"
                disabled={isDisabled}
              />
            </Tooltip>
          </Upload>

          <Tooltip title="Удалить обложку">
            <Button
              danger
              type="default"
              icon={<DeleteOutlined />}
              size="small"
              disabled={isDisabled || !coverImageUrl}
              onClick={onDelete}
            />
          </Tooltip>
        </div>
      </div>
    </div>
  );
};
