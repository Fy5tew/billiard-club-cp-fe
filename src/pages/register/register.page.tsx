import { zodResolver } from '@hookform/resolvers/zod';
import type { FC } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router';

import { useRegister } from '@/api/hooks/auth';
import { AppRoute } from '@/constants/app-route.constants';

import { registerSchema, type RegisterSchema } from './register.validation';

export const RegisterPage: FC = () => {
  const navigate = useNavigate();

  const { register, handleSubmit, reset } = useForm<RegisterSchema>({
    resolver: zodResolver(registerSchema),
  });

  const { isPending, mutateAsync: registerAccount } = useRegister();

  const onSubmit = async (data: RegisterSchema) => {
    console.log(await registerAccount(data));
    reset();
    void navigate(AppRoute.LOGIN);
  };

  return (
    <div>
      <h1>Register Page</h1>
      <form
        onSubmit={handleSubmit(onSubmit)}
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '5px',
          maxWidth: '300px',
        }}
      >
        <input
          placeholder="Email"
          disabled={isPending}
          {...register('email')}
        />
        <input placeholder="Name" disabled={isPending} {...register('name')} />
        <input
          placeholder="Surname"
          disabled={isPending}
          {...register('surname')}
        />
        <input
          placeholder="Password"
          type="password"
          disabled={isPending}
          {...register('password')}
        />
        <input type="submit" value="Register" disabled={isPending} />
      </form>
    </div>
  );
};
