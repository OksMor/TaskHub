import { z } from 'zod';

export const AuthSchema = z.object({
  email: z.string().min(1, 'Email is required').email('Invalid email address'),
});

export const AuthSchemaFull = z.object({
  email: z.email('Invalid email address'),
  password: z.string().min(6, 'Password must be at last 6 characters'),
});
