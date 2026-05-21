import { NextRequest, NextResponse } from "next/server";

// Stripe webhook handler — prepared for Phase 8
// IMPORTANT: raw body must be used (not req.json()) for signature verification
export async function POST(req: NextRequest) {
  const rawBody = await req.text();
  const signature = req.headers.get("stripe-signature");

  if (!signature || !process.env.STRIPE_WEBHOOK_SECRET) {
    return NextResponse.json({ error: "Webhook not configured" }, { status: 503 });
  }

  // TODO Phase 8: verify signature and handle events
  // const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);
  // const event = stripe.webhooks.constructEvent(rawBody, signature, process.env.STRIPE_WEBHOOK_SECRET!);
  // handle: payment_intent.succeeded, payment_intent.payment_failed

  void rawBody;
  return NextResponse.json({ received: true });
}
