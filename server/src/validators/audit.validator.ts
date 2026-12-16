import { z } from 'zod';

export const createAuditSchema = z.object({
  url: z.string().trim().min(3, 'Please enter a valid website URL').max(2048),
  maxPages: z.coerce.number().int().min(1).max(100).default(15),
  maxDepth: z.coerce.number().int().min(0).max(5).default(2),
});

export type CreateAuditInput = z.infer<typeof createAuditSchema>;