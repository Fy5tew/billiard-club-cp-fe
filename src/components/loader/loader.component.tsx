import { Flex, Spin } from 'antd';
import type { FC } from 'react';

import { DELAY } from './loader.constants';
import type { LoaderProps } from './loader.types';

export const Loader: FC<LoaderProps> = ({ ...spinProps }) => {
  return (
    <Flex align="center" justify="center" flex={1}>
      <Spin delay={DELAY} {...spinProps} />
    </Flex>
  );
};
