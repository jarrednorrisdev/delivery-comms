import { z } from 'zod';

export const pouchSizeSchema = z.enum(['A', 'B', 'C', 'D', 'E', 'F']);

export const catSchema = z.object({
  breed: z.string().min(1),
  name: z.string().min(1),
  pouchSize: pouchSizeSchema,
  subscriptionActive: z.boolean(),
});

export const customerSchema = z.object({
  cats: z.array(catSchema),
  email: z.string().email(),
  firstName: z.string().min(1),
  id: z.string().uuid(),
  lastName: z.string().min(1),
});

export const customerDatasetSchema = z.array(customerSchema);

export type Cat = z.infer<typeof catSchema>;
export type Customer = z.infer<typeof customerSchema>;
export type PouchSize = z.infer<typeof pouchSizeSchema>;
