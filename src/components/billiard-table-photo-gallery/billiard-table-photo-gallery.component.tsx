import { Card, Empty, Flex, Image, Typography } from 'antd';
import type { FC } from 'react';

import styles from './billiard-table-photo-gallery.styles.module.scss';
import type { BilliardTablePhotoGalleryProps } from './billiard-table-photo-gallery.types';

export const BilliardTablePhotoGallery: FC<BilliardTablePhotoGalleryProps> = ({
  photos,
}) => {
  if (!photos.length) {
    return (
      <Empty
        description={
          <Typography.Text type="secondary">
            Фотографии для этого стола пока не добавлены
          </Typography.Text>
        }
      />
    );
  }

  return (
    <div className={styles.grid}>
      {photos.map((photo) => (
        <Card key={photo.id} className={styles.card}>
          <Flex vertical className={styles.cardContent}>
            <div className={styles.imageWrapper}>
              <Image
                className={styles.image}
                src={photo.photoUrl}
                alt={photo.photoFilename}
              />
            </div>
          </Flex>
        </Card>
      ))}
    </div>
  );
};
