import { z } from 'zod';

/** Response of GET /v1/health. */
export const healthResponseSchema = z.strictObject({
  status: z.literal('ok'),
  service: z.literal('monarflow-api'),
  version: z.string(),
  engineVersion: z.string(),
  time: z.iso.datetime(),
});

export type HealthResponse = z.infer<typeof healthResponseSchema>;
