import {
  DeleteOutlined,
  FileImageOutlined,
  UploadOutlined,
} from '@ant-design/icons';
import { Button, Image, Tooltip, Typography, Upload } from 'antd';
import type { FC } from 'react';

import styles from './news-cover-upload.styles.module.scss';
import type {
  NewsCoverUploadChangeHandler,
  NewsCoverUploadProps,
} from './news-cover-upload.types';

export const NewsCoverUpload: FC<NewsCoverUploadProps> = ({
  coverImageUrl,
  isDisabled = false,
  isPending = false,
  onUpload,
  onDelete,
}) => {
  const handleUploadChange: NewsCoverUploadChangeHandler = async ({
    fileList,
  }) => {
    const file = fileList.at(-1)?.originFileObj;

    if (!file) {
      return;
    }

    await onUpload(file);
  };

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
            disabled={isDisabled || isPending}
            fileList={[]}
            showUploadList={false}
            onChange={handleUploadChange}
          >
            <Tooltip title="Загрузить обложку">
              <Button
                icon={<UploadOutlined />}
                type="default"
                size="small"
                disabled={isDisabled || isPending}
              />
            </Tooltip>
          </Upload>

          <Tooltip title="Удалить обложку">
            <Button
              danger
              type="default"
              icon={<DeleteOutlined />}
              size="small"
              disabled={isDisabled || isPending || !coverImageUrl}
              onClick={() => void onDelete()}
            />
          </Tooltip>
        </div>
      </div>
    </div>
  );
};
