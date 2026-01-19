import { z } from 'zod';

export const authPayloadSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export type AuthPayload = z.infer<typeof authPayloadSchema>;
