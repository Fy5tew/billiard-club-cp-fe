import { zodResolver } from '@hookform/resolvers/zod';
import type { FC } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router';

import { useLogin } from '@/api/hooks/auth';
import { AppRoute } from '@/constants/app-route.constants';
import { selectSetAccessToken, useAuthStore } from '@/store/auth';

import { loginSchema, type LoginSchema } from './login.validation';

export const LoginPage: FC = () => {
  const navigate = useNavigate();
  const setAccessToken = useAuthStore(selectSetAccessToken);

  const { register, handleSubmit, reset } = useForm<LoginSchema>({
    resolver: zodResolver(loginSchema),
  });

  const { isPending, mutateAsync: login } = useLogin();

  const onSubmit = async (data: LoginSchema) => {
    const { accessToken } = await login(data);
    reset();
    setAccessToken(accessToken);
    void navigate(AppRoute.HOME);
  };

  return (
    <div>
      <h1>LoginPage</h1>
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
        <input
          placeholder="Password"
          type="password"
          disabled={isPending}
          {...register('password')}
        />
        <input type="submit" value="Login" disabled={isPending} />
      </form>
    </div>
  );
};
