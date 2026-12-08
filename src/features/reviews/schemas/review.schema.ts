import { z } from "zod";

export const REVIEW_AUTH_ERROR = "Please sign in to leave a review";

export const reviewSchema = z.object({
  productId: z.string().min(1),
  rating: z.number().int().min(1, "Select a rating").max(5),
  title: z
    .string()
    .trim()
    .max(80, "Keep the title under 80 characters")
    .optional(),
  body: z
    .string()
    .trim()
    .min(10, "Tell us a little more (at least 10 characters)")
    .max(1000),
});

export type ReviewInput = z.infer<typeof reviewSchema>;
