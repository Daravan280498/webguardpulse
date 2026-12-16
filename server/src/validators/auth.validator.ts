import { z } from 'zod';

export const registerSchema = z.object({
  fullName: z.string().trim().min(2, 'Full name must be at least 2 characters').max(100),
  email: z.string().trim().toLowerCase().email('Please provide a valid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters').max(128),
  companyName: z.string().trim().max(120).optional(),
});

export const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email('Please provide a valid email address'),
  password: z.string().min(1, 'Password is required'),
});

export const updateProfileSchema = z.object({
  fullName: z.string().trim().min(2).max(100),
  companyName: z.string().trim().max(120).optional().nullable(),
  agencyLogoUrl: z
    .string()
    .trim()
    .max(500)
    .refine((v) => !v || v.startsWith('https://') || v.startsWith('http://') || v.startsWith('data:image/'), {
      message: 'Logo must be a valid HTTP/HTTPS URL or image data URI',
    })
    .optional()
    .nullable(),
  brandPrimaryColor: z
    .string()
    .trim()
    .regex(/^#[0-9A-Fa-f]{6}$/, 'Brand color must be a 6-digit hex code (e.g., #2563EB)')
    .optional(),
  reportFooterText: z.string().trim().max(240).optional().nullable(),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;