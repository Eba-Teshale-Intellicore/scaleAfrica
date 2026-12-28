import { z } from "zod";

export const categorySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Category name must contain at least 2 characters.")
    .max(100, "Category name cannot exceed 100 characters."),

  parent: z
    .string()
    .nullable()
    .optional(),

  image_file: z
    .file()
    .max(5 * 1024 * 1024, "Image size must not exceed 5 MB.")
    .mime(
      ["image/jpeg", "image/png", "image/webp"],
      "Only JPEG, PNG, and WebP images are allowed."
    )
    .nullable()
    .optional(),

  is_feature: z.boolean().default(false),
  is_active: z.boolean().default(false),

  display_order: z
    .number()
    .int()
    .min(0, "Display order cannot be negative.")
    .default(0),
});

export type CategoryFormValues = z.infer<
  typeof categorySchema
>;

export const categoryUpdateSchema = categorySchema.extend({
  remove_image: z.boolean().default(false),
}).refine(
  (data) => !(data.image_file && data.remove_image),
  {
    message: "You cannot upload and remove an image simultaneously.",
    path: ["image_file"],
  }
);
