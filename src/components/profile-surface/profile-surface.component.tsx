import { DeleteTwoTone, EditTwoTone } from '@ant-design/icons';
import {
  Button,
  Card,
  Empty,
  Flex,
  Space,
  Tag,
  Tooltip,
  Typography,
  theme,
} from 'antd';
import type { FC } from 'react';

import { UserRole, type UserResponseBody } from '@/api/types/users.types';
import { DetailPanelSkeleton } from '@/components/content-skeletons';
import { PageHeader } from '@/components/page-header';
import { UserAvatar } from '@/components/user-avatar';
import { userRoleToColor } from '@/utils/user-role-to-color.util';
import { userRoleToText } from '@/utils/user-role-to-text.util';
import { userStatusToColor } from '@/utils/user-status-to-color.util';
import { userStatusToText } from '@/utils/user-status-to-text.util';

import styles from './profile-surface.styles.module.scss';
import type {
  ProfileSurfaceProps,
  ProfileSurfaceSectionProps,
} from './profile-surface.types';

const getAccessSummary = (user?: UserResponseBody | null): string => {
  switch (user?.role) {
    case UserRole.Admin:
      return 'Полный доступ к управлению пользователями, бронями, турнирами и контентом клуба.';
    case UserRole.Manager:
      return 'Доступ к работе с пользователями, ручными бронированиями и операционными задачами клуба.';
    default:
      return 'Онлайн-бронирование столов, участие в турнирах и управление личным профилем.';
  }
};

export const ProfileSurfaceSection: FC<ProfileSurfaceSectionProps> = ({
  title,
  action,
  isLoading = false,
  loadingFallback,
  isEmpty = false,
  emptyFallback,
  children,
}) => {
  const sectionContent = isLoading
    ? loadingFallback
    : isEmpty
      ? (emptyFallback ?? (
          <Flex align="center" justify="center" className={styles.sectionEmpty}>
            <Empty description="Пока здесь ничего нет" />
          </Flex>
        ))
      : children;

  return (
    <section className={styles.section}>
      <Flex
        justify="space-between"
        align="center"
        className={styles.sectionHeader}
        wrap
      >
        <Typography.Title level={3} className={styles.sectionTitle}>
          {title}
        </Typography.Title>
        {action}
      </Flex>
      <div>{sectionContent}</div>
    </section>
  );
};

export const ProfileSurface: FC<ProfileSurfaceProps> = ({
  eyebrow,
  title,
  subtitle = 'Личный кабинет пользователя',
  user,
  isLoading = false,
  canEdit = false,
  canDelete = false,
  editTooltip = 'Редактировать информацию',
  deleteTooltip = 'Удалить аккаунт',
  onEdit,
  onDelete,
  children,
}) => {
  const { token } = theme.useToken();

  return (
    <Card className={styles.panel} classNames={{ body: styles.panelBody }}>
      <Flex vertical className={styles.content}>
        <PageHeader
          eyebrow={eyebrow}
          title={title}
          subtitle={subtitle}
          actions={
            (canEdit || canDelete) && (
              <Space>
                {canEdit && (
                  <Tooltip title={editTooltip}>
                    <Button
                      size="large"
                      type="text"
                      onClick={onEdit}
                      disabled={isLoading}
                    >
                      <EditTwoTone />
                    </Button>
                  </Tooltip>
                )}
                {canDelete && (
                  <Tooltip title={deleteTooltip}>
                    <Button
                      danger
                      size="large"
                      type="text"
                      onClick={onDelete}
                      disabled={isLoading}
                    >
                      <DeleteTwoTone twoToneColor={token.colorError} />
                    </Button>
                  </Tooltip>
                )}
              </Space>
            )
          }
        />

        {isLoading ? (
          <DetailPanelSkeleton sectionCount={2} />
        ) : user ? (
          <section className={styles.hero}>
            <div className={styles.heroIdentity}>
              <UserAvatar
                src={user.photoUrl}
                name={user.name}
                surname={user.surname}
                size={112}
              />

              <div className={styles.heroCopy}>
                <Typography.Title level={2} className={styles.heroTitle}>
                  {user.name} {user.surname}
                </Typography.Title>

                <div className={styles.heroTags}>
                  <Tag color={userRoleToColor(user.role)}>
                    {userRoleToText(user.role)}
                  </Tag>
                  <Tag color={userStatusToColor(user.status)}>
                    {userStatusToText(user.status)}
                  </Tag>
                </div>
              </div>
            </div>

            <div className={styles.heroFacts}>
              <div className={styles.factCard}>
                <Typography.Text className={styles.factLabel}>
                  Email
                </Typography.Text>
                <Typography.Text className={styles.factValue} copyable>
                  {user.email}
                </Typography.Text>
              </div>

              <div className={styles.factCard}>
                <Typography.Text className={styles.factLabel}>
                  Возможности аккаунта
                </Typography.Text>
                <Typography.Paragraph className={styles.factDescription}>
                  {getAccessSummary(user)}
                </Typography.Paragraph>
              </div>
            </div>
          </section>
        ) : null}

        {children}
      </Flex>
    </Card>
  );
};
