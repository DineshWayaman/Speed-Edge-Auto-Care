import { z } from "zod";

const whatsappRegex = /^\+94[0-9]{9}$/;

export const updateProfileSchema = z.object({
  name: z.string().min(2).optional(),
  whatsapp: z
    .string()
    .regex(whatsappRegex, "WhatsApp must be in format +94XXXXXXXXX")
    .optional(),
  phone: z.string().optional().nullable(),
});

export const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, "Current password is required"),
    newPassword: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(/[A-Z]/, "Must contain an uppercase letter")
      .regex(/[0-9]/, "Must contain a number"),
    confirmPassword: z.string(),
  })
  .refine((d) => d.newPassword === d.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;
export type ChangePasswordInput = z.infer<typeof changePasswordSchema>;
