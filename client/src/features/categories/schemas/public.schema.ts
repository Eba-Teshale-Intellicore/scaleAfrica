import { z } from "zod";

export const CategoryPublicSchema = z.object({
  id: z.string().uuid(),
  name: z.string(),
  slug: z.string(),
  parent: z.string().uuid().nullable(),
  image: z.string().url().nullable(),
  is_feature: z.boolean(),
  display_order: z.number().int().nonnegative(),
});

export const CategoriesPublicSchema = z.array(
  CategoryPublicSchema
);
