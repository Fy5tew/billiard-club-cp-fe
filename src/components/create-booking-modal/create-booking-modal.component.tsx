import type { FC } from 'react';

import { CreateSelfBookingModal } from './components/create-self-booking-modal/create-self-booking-modal.component';
import { CreateUserBookingModal } from './components/create-user-booking-modal/create-user-booking-modal.component';
import type { CreateBookingModalProps } from './create-booking-modal.types';

export const CreateBookingModal: FC<CreateBookingModalProps> = ({
  mode,
  ...props
}) => {
  switch (mode) {
    case 'self':
      return <CreateSelfBookingModal {...props} />;
    case 'user':
      return <CreateUserBookingModal {...props} />;
  }
};
