import { InboxOutlined } from '@ant-design/icons';
import { Button, Empty, Flex, Form, Upload, Typography } from 'antd';
import type { FC } from 'react';

import type { BilliardTablePhotoId } from '@/api/types/billiard-tables.types';

import { BilliardTablePhotoManagerItem } from './billiard-table-photo-manager-item.component';
import styles from './billiard-table-photo-manager.styles.module.scss';
import type {
  BilliardTablePhotoManagerProps,
  BilliardTablePhotoUploadChangeHandler,
} from './billiard-table-photo-manager.types';

const movePhotoIds = (
  photoIds: BilliardTablePhotoId[],
  photoId: BilliardTablePhotoId,
  targetIndexOffset: number,
): BilliardTablePhotoId[] => {
  const currentIndex = photoIds.indexOf(photoId);
  const nextIndex = currentIndex + targetIndexOffset;

  if (currentIndex < 0 || nextIndex < 0 || nextIndex >= photoIds.length) {
    return photoIds;
  }

  const nextPhotoIds = [...photoIds];
  const [movedPhotoId] = nextPhotoIds.splice(currentIndex, 1);

  nextPhotoIds.splice(nextIndex, 0, movedPhotoId);

  return nextPhotoIds;
};

export const BilliardTablePhotoManager: FC<BilliardTablePhotoManagerProps> = ({
  photos,
  isPending = false,
  onUpload,
  onDelete,
  onReorder,
}) => {
  const handleUploadChange: BilliardTablePhotoUploadChangeHandler = async ({
    fileList,
  }) => {
    const files = fileList
      .map((file) => file.originFileObj)
      .filter((file): file is NonNullable<typeof file> => !!file);

    if (!files.length) {
      return;
    }

    await onUpload(files);
  };

  const handleMoveBackward = async (photoId: BilliardTablePhotoId) => {
    await onReorder(
      movePhotoIds(
        photos.map(({ id }) => id),
        photoId,
        -1,
      ),
    );
  };

  const handleMoveForward = async (photoId: BilliardTablePhotoId) => {
    await onReorder(
      movePhotoIds(
        photos.map(({ id }) => id),
        photoId,
        1,
      ),
    );
  };

  return (
    <Form.Item label="Фотографии стола">
      <Flex vertical gap="middle">
        <Upload
          multiple
          accept="image/*"
          fileList={[]}
          showUploadList={false}
          beforeUpload={() => false}
          disabled={isPending}
          onChange={handleUploadChange}
        >
          <Button type="primary" icon={<InboxOutlined />} disabled={isPending}>
            Загрузить фотографии
          </Button>
        </Upload>
        {photos.length ? (
          <div className={styles.grid}>
            {photos.map((photo, index) => (
              <BilliardTablePhotoManagerItem
                key={photo.id}
                photo={photo}
                isPending={isPending}
                isFirst={index === 0}
                isLast={index === photos.length - 1}
                onDelete={onDelete}
                onMoveBackward={handleMoveBackward}
                onMoveForward={handleMoveForward}
              />
            ))}
          </div>
        ) : (
          <Empty
            description={
              <Typography.Text type="secondary">
                У этого стола пока нет фотографий
              </Typography.Text>
            }
          />
        )}
      </Flex>
    </Form.Item>
  );
};
