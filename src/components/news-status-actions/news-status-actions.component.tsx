import { Button, Modal } from 'antd';
import type { FC, MouseEvent } from 'react';

import { NewsStatus } from '@/api/types/news.types';

import type { NewsStatusActionsProps } from './news-status-actions.types';

export const NewsStatusActions: FC<NewsStatusActionsProps> = ({
  news,
  isPending = false,
  onEdit,
  onDelete,
  onSendToReview,
  onReturnToDraft,
  onPublish,
  onUnpublish,
}) => {
  const runAction = (event: MouseEvent<HTMLElement>, action: () => void) => {
    event.stopPropagation();
    action();
  };

  const openPublishConfirm = (event: MouseEvent<HTMLElement>) => {
    event.stopPropagation();

    Modal.confirm({
      title: 'Опубликовать новость?',
      content:
        'После публикации новость станет доступна всем пользователям и гостям.',
      okText: 'Опубликовать',
      cancelText: 'Отмена',
      onOk: async () => {
        onPublish?.(news);
      },
    });
  };

  const openUnpublishConfirm = (event: MouseEvent<HTMLElement>) => {
    event.stopPropagation();

    Modal.confirm({
      title: 'Снять новость с публикации?',
      content:
        'Новость будет возвращена в черновики и исчезнет из публичного списка.',
      okText: 'Снять с публикации',
      cancelText: 'Отмена',
      okButtonProps: { danger: true },
      onOk: async () => {
        onUnpublish?.(news);
      },
    });
  };

  const openDeleteConfirm = (event: MouseEvent<HTMLElement>) => {
    event.stopPropagation();

    Modal.confirm({
      title: 'Удалить новость?',
      content:
        'Черновик будет удален без возможности восстановления. Продолжить?',
      okText: 'Удалить',
      cancelText: 'Отмена',
      okButtonProps: { danger: true },
      onOk: async () => {
        onDelete?.(news);
      },
    });
  };

  if (news.status === NewsStatus.Draft) {
    return (
      <>
        {onEdit && (
          <Button
            disabled={isPending}
            onClick={(event) => runAction(event, () => onEdit(news))}
          >
            Редактировать
          </Button>
        )}
        {onSendToReview && (
          <Button
            type="primary"
            disabled={isPending}
            onClick={(event) => runAction(event, () => onSendToReview(news))}
          >
            Отправить на ревью
          </Button>
        )}
        {onDelete && (
          <Button danger disabled={isPending} onClick={openDeleteConfirm}>
            Удалить
          </Button>
        )}
      </>
    );
  }

  if (news.status === NewsStatus.Review) {
    return (
      <>
        {onReturnToDraft && (
          <Button
            disabled={isPending}
            onClick={(event) => runAction(event, () => onReturnToDraft(news))}
          >
            Вернуть в черновик
          </Button>
        )}
        {onPublish && (
          <Button
            type="primary"
            disabled={isPending}
            onClick={openPublishConfirm}
          >
            Опубликовать
          </Button>
        )}
      </>
    );
  }

  return (
    <>
      {onUnpublish && (
        <Button danger disabled={isPending} onClick={openUnpublishConfirm}>
          Снять с публикации
        </Button>
      )}
    </>
  );
};
