import { NextResponse } from "next/server";

// Stripe PaymentIntent endpoint — prepared but inactive until Phase 8
export async function POST() {
  return NextResponse.json(
    { error: "Payment gateway not yet activated" },
    { status: 503 }
  );
}
