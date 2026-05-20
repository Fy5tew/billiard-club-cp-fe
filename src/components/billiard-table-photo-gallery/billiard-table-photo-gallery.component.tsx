import { LeftOutlined, RightOutlined } from '@ant-design/icons';
import { Button, Carousel, Empty, Flex, Image, Typography } from 'antd';
import type { CarouselRef } from 'antd/es/carousel';
import { useRef, useState, type FC } from 'react';

import styles from './billiard-table-photo-gallery.styles.module.scss';
import type { BilliardTablePhotoGalleryProps } from './billiard-table-photo-gallery.types';

export const BilliardTablePhotoGallery: FC<BilliardTablePhotoGalleryProps> = ({
  photos,
}) => {
  const carouselRef = useRef<CarouselRef | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    carouselRef.current?.prev();
  };

  const handleNext = () => {
    carouselRef.current?.next();
  };

  const handleThumbnailClick = (index: number) => {
    carouselRef.current?.goTo(index);
    setActiveIndex(index);
  };

  if (!photos.length) {
    return (
      <Flex align="center" justify="center" className={styles.emptyState}>
        <Empty
          description={
            <Typography.Text type="secondary">
              {
                '\u0424\u043e\u0442\u043e\u0433\u0440\u0430\u0444\u0438\u0438 \u0434\u043b\u044f \u044d\u0442\u043e\u0433\u043e \u0441\u0442\u043e\u043b\u0430 \u043f\u043e\u043a\u0430 \u043d\u0435 \u0434\u043e\u0431\u0430\u0432\u043b\u0435\u043d\u044b'
              }
            </Typography.Text>
          }
        />
      </Flex>
    );
  }

  return (
    <Image.PreviewGroup>
      <div className={styles.gallery}>
        <div className={styles.stage}>
          <Carousel
            ref={carouselRef}
            dots={false}
            infinite={photos.length > 1}
            beforeChange={(_, next) => setActiveIndex(next)}
            className={styles.carousel}
          >
            {photos.map((photo) => (
              <div key={photo.id} className={styles.slide}>
                <div className={styles.slideInner}>
                  <Image
                    className={styles.image}
                    src={photo.photoUrl}
                    alt={photo.photoFilename}
                  />
                </div>
              </div>
            ))}
          </Carousel>

          {photos.length > 1 && (
            <>
              <div className={styles.controls}>
                <Button
                  shape="circle"
                  size="large"
                  className={styles.arrowButton}
                  icon={<LeftOutlined />}
                  onClick={handlePrev}
                  aria-label="Previous photo"
                />
                <Button
                  shape="circle"
                  size="large"
                  className={styles.arrowButton}
                  icon={<RightOutlined />}
                  onClick={handleNext}
                  aria-label="Next photo"
                />
              </div>

              <div className={styles.counter}>
                {activeIndex + 1} / {photos.length}
              </div>
            </>
          )}
        </div>

        {photos.length > 1 && (
          <div className={styles.thumbnailRail}>
            {photos.map((photo, index) => (
              <button
                key={photo.id}
                type="button"
                className={
                  index === activeIndex
                    ? `${styles.thumbnail} ${styles.thumbnailActive}`
                    : styles.thumbnail
                }
                onClick={() => handleThumbnailClick(index)}
              >
                <Image
                  preview={false}
                  className={styles.thumbnailImage}
                  src={photo.photoUrl}
                  alt={photo.photoFilename}
                />
              </button>
            ))}
          </div>
        )}
      </div>
    </Image.PreviewGroup>
  );
};
