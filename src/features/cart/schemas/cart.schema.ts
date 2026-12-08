import { z } from "zod";

export const cartInputSchema = z
  .array(
    z.object({
      variantId: z.string().min(1).max(40),
      quantity: z.number().int().min(1).max(99),
    }),
  )
  .max(50);

export type CartInput = z.infer<typeof cartInputSchema>;

export const couponCodeSchema = z
  .string()
  .trim()
  .toUpperCase()
  .min(2)
  .max(32)
  .regex(/^[A-Z0-9_-]+$/);
