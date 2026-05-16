import { Form, InputNumber, Modal, Typography, message } from 'antd';
import { useEffect, type FC } from 'react';

import styles from './tournament-match-result-modal.styles.module.scss';
import type { TournamentMatchResultModalProps } from './tournament-match-result-modal.types';
import { validateMatchResult } from './tournament-match-result-modal.validation';

type MatchResultFormValues = {
  scoreA?: number;
  scoreB?: number;
};

const getParticipantLabel = (
  participant?: { surname: string; name: string; email?: string } | null,
) => {
  if (!participant) {
    return 'Участник не найден';
  }

  return `${participant.surname} ${participant.name}`;
};

export const TournamentMatchResultModal: FC<
  TournamentMatchResultModalProps
> = ({ open, match, confirmLoading, onCancel, onSubmit }) => {
  const [form] = Form.useForm<MatchResultFormValues>();

  useEffect(() => {
    if (!open) {
      form.resetFields();
    }
  }, [form, open]);

  const handleOk = async () => {
    const values = await form.validateFields();
    const error = validateMatchResult(values);

    if (error) {
      message.error(error);
      return;
    }

    await onSubmit({
      scoreA: values.scoreA!,
      scoreB: values.scoreB!,
    });
  };

  return (
    <Modal
      title="Результат матча"
      open={open}
      okText="Сохранить"
      cancelText="Отмена"
      confirmLoading={confirmLoading}
      destroyOnHidden
      onOk={handleOk}
      onCancel={onCancel}
    >
      <Form form={form} layout="vertical">
        <div className={styles.scoreList}>
          <div className={styles.scoreLine}>
            <Typography.Text>
              {getParticipantLabel(match?.participantA)}
            </Typography.Text>
            <Form.Item
              name="scoreA"
              className={styles.scoreField}
              rules={[{ required: true, message: 'Укажите счёт' }]}
            >
              <InputNumber min={0} precision={0} />
            </Form.Item>
          </div>
          <div className={styles.scoreLine}>
            <Typography.Text>
              {getParticipantLabel(match?.participantB)}
            </Typography.Text>
            <Form.Item
              name="scoreB"
              className={styles.scoreField}
              rules={[{ required: true, message: 'Укажите счёт' }]}
            >
              <InputNumber min={0} precision={0} />
            </Form.Item>
          </div>
        </div>
      </Form>
    </Modal>
  );
};
