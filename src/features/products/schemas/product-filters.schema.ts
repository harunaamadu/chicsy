import { z } from "zod";

export const SORT_VALUES = [
  "newest",
  "price-asc",
  "price-desc",
  "rating",
] as const;

export type RawSearchParams = Record<string, string | string[] | undefined>;

const list = z
  .string()
  .optional()
  .catch(undefined)
  .transform((v) =>
    v
      ? [
          ...new Set(
            v
              .split(",")
              .map((s) => s.trim())
              .filter(Boolean),
          ),
        ].slice(0, 20)
      : [],
  );

const money = z.coerce
  .number()
  .int()
  .min(0)
  .max(100000)
  .optional()
  .catch(undefined);

export const productFiltersSchema = z.object({
  q: z.string().trim().min(1).max(80).optional().catch(undefined),
  gender: z.enum(["men", "women", "unisex"]).optional().catch(undefined),
  color: list,
  size: list,
  tag: z.string().trim().min(1).max(40).optional().catch(undefined),
  minPrice: money, // whole currency units in the URL
  maxPrice: money,
  sort: z.enum(SORT_VALUES).catch("newest"),
  page: z.coerce.number().int().min(1).max(500).catch(1),
});

export type ProductFilters = z.infer<typeof productFiltersSchema>;

/** Never throws: bad values fall back to defaults. */
export function parseProductFilters(raw: RawSearchParams): ProductFilters {
  const flat: Record<string, string> = {};
  for (const [key, value] of Object.entries(raw)) {
    const first = Array.isArray(value) ? value[0] : value;
    if (first !== undefined && first !== "") flat[key] = first;
  }
  return productFiltersSchema.parse(flat);
}
