import { z } from 'zod';

export interface Item {
  id: string;
  title: string;
  subtitle: string;
  createdAt: number;
}

export const ItemSchema = z.object({
  title: z.string().min(3, { message: "Title must be at least 3 characters long" }),
  subtitle: z.string().min(5, { message: "Subtitle must be at least 5 characters long" }),
});

export type ItemFormData = z.infer<typeof ItemSchema>;