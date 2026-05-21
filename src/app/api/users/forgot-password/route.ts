import { NextRequest, NextResponse } from "next/server";
import { forgotPasswordSchema } from "@/lib/validations/auth";
import { createPasswordResetToken } from "@/lib/server/services/auth.service";
import { sendPasswordReset } from "@/lib/server/services/email.service";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = forgotPasswordSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid email" }, { status: 400 });
    }

    const result = await createPasswordResetToken(parsed.data.email);

    // Always return 200 to prevent email enumeration attacks
    if (result) {
      if (process.env.RESEND_API_KEY) {
        sendPasswordReset({ to: parsed.data.email, name: result.name, token: result.token })
          .catch((e) => console.error("[email] password reset failed:", e));
      } else {
        console.log(`[DEV] Password reset token for ${parsed.data.email}: ${result.token}`);
      }
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[POST /api/users/forgot-password]", err);
    return NextResponse.json({ ok: true }); // always 200
  }
}
