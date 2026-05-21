import "server-only";
import bcrypt from "bcryptjs";
import crypto from "crypto";
import { db } from "@/lib/server/db";
import type { RegisterInput } from "@/lib/validations/auth";

const BCRYPT_ROUNDS = 12;

export async function registerUser(data: RegisterInput) {
  const existing = await db.user.findFirst({
    where: { OR: [{ email: data.email }, { whatsapp: data.whatsapp }] },
    select: { id: true, email: true, whatsapp: true },
  });

  if (existing?.email === data.email) {
    throw new Error("EMAIL_TAKEN");
  }
  if (existing?.whatsapp === data.whatsapp) {
    throw new Error("WHATSAPP_TAKEN");
  }

  const passwordHash = await bcrypt.hash(data.password, BCRYPT_ROUNDS);
  const user = await db.user.create({
    data: {
      email: data.email,
      name: data.name,
      whatsapp: data.whatsapp,
      passwordHash,
    },
    select: { id: true, email: true, name: true, role: true },
  });

  return user;
}

export async function createPasswordResetToken(email: string) {
  const user = await db.user.findUnique({ where: { email } });
  if (!user) return null;

  const token = crypto.randomBytes(32).toString("hex");
  const expiry = new Date(Date.now() + 60 * 60 * 1000); // 1 hour

  await db.user.update({
    where: { id: user.id },
    data: { resetToken: token, resetTokenExpiry: expiry },
  });

  return { token, userId: user.id, name: user.name };
}

export async function resetPassword(token: string, newPassword: string) {
  const user = await db.user.findUnique({
    where: { resetToken: token },
    select: { id: true, resetTokenExpiry: true },
  });

  if (!user || !user.resetTokenExpiry || user.resetTokenExpiry < new Date()) {
    throw new Error("INVALID_OR_EXPIRED_TOKEN");
  }

  const passwordHash = await bcrypt.hash(newPassword, BCRYPT_ROUNDS);
  await db.user.update({
    where: { id: user.id },
    data: { passwordHash, resetToken: null, resetTokenExpiry: null },
  });
}
