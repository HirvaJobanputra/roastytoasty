import { z } from 'zod';
import { insertFoodSchema, foods } from './schema';

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
  internal: z.object({
    message: z.string(),
  }),
};

export const api = {
  foods: {
    list: {
      method: 'GET' as const,
      path: '/api/foods',
      responses: {
        200: z.array(z.custom<typeof foods.$inferSelect>()),
      },
    },
    // Optional: if we want to add more foods later via UI
    create: {
      method: 'POST' as const,
      path: '/api/foods',
      input: insertFoodSchema,
      responses: {
        201: z.custom<typeof foods.$inferSelect>(),
        400: errorSchemas.validation,
      },
    },
  },
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}
