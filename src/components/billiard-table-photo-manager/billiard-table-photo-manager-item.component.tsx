import {
  ArrowLeftOutlined,
  ArrowRightOutlined,
  DeleteOutlined,
} from '@ant-design/icons';
import { Button, Card, Flex, Image, Space, Typography } from 'antd';
import type { FC } from 'react';

import styles from './billiard-table-photo-manager.styles.module.scss';
import type { BilliardTablePhotoManagerItemProps } from './billiard-table-photo-manager.types';

export const BilliardTablePhotoManagerItem: FC<
  BilliardTablePhotoManagerItemProps
> = ({
  photo,
  isPending,
  isFirst,
  isLast,
  onDelete,
  onMoveBackward,
  onMoveForward,
}) => {
  const handleMoveBackward = async () => {
    await onMoveBackward(photo.id);
  };

  const handleMoveForward = async () => {
    await onMoveForward(photo.id);
  };

  const handleDelete = async () => {
    await onDelete(photo.id);
  };

  return (
    <Card className={styles.card}>
      <Flex vertical gap="middle" className={styles.cardContent}>
        <div className={styles.imageWrapper}>
          <Image
            className={styles.image}
            src={photo.photoUrl}
            alt={photo.photoFilename}
          />
        </div>
        <Flex justify="space-between" align="center" gap="middle">
          <Typography.Text
            type="secondary"
            ellipsis={{ tooltip: photo.photoFilename }}
            className={styles.filename}
          >
            {photo.photoFilename}
          </Typography.Text>
          <Space>
            <Button
              icon={<ArrowLeftOutlined />}
              disabled={isPending || isFirst}
              onClick={handleMoveBackward}
            />
            <Button
              icon={<ArrowRightOutlined />}
              disabled={isPending || isLast}
              onClick={handleMoveForward}
            />
            <Button
              danger
              icon={<DeleteOutlined />}
              disabled={isPending}
              onClick={handleDelete}
            />
          </Space>
        </Flex>
      </Flex>
    </Card>
  );
};
