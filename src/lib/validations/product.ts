import { z } from "zod";

export const productSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  slug: z
    .string()
    .regex(/^[a-z0-9-]+$/, "Slug can only contain lowercase letters, numbers, and hyphens")
    .optional(),
  description: z.string().min(10, "Description must be at least 10 characters"),
  shortDesc: z.string().max(200).optional(),
  sku: z.string().min(1, "SKU is required"),
  status: z.enum(["DRAFT", "ACTIVE", "ARCHIVED"]).optional(),
  priceInCents: z.number().int().positive("Price must be greater than 0"),
  compareAtCents: z.number().int().positive().optional().nullable(),
  costInCents: z.number().int().positive().optional().nullable(),
  stock: z.number().int().min(0).optional(),
  lowStockAlert: z.number().int().min(0).optional(),
  trackInventory: z.boolean().optional(),
  isFeatured: z.boolean().optional(),
  isNew: z.boolean().optional(),
  weight: z.number().positive().optional().nullable(),
  metaTitle: z.string().max(60).optional(),
  metaDesc: z.string().max(160).optional(),
  categoryId: z.string().min(1, "Category is required"),
  tags: z.array(z.string()).optional(),
  images: z
    .array(
      z.object({
        url: z.string().min(1),
        publicId: z.string().min(1),
        alt: z.string().optional(),
        sortOrder: z.number().int().optional(),
      })
    )
    .optional(),
});

export const updateProductSchema = productSchema.partial().extend({
  id: z.string().cuid(),
});

export type ProductInput = z.infer<typeof productSchema>;
export type UpdateProductInput = z.infer<typeof updateProductSchema>;
