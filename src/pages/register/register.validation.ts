import z from 'zod';

export const registerSchema = z.object({
  email: z.email(),
  name: z.string(),
  surname: z.string(),
  password: z.string(),
});

export type RegisterSchema = z.infer<typeof registerSchema>;
