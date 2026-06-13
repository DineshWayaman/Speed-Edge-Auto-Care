import "server-only";
import crypto from "crypto";

const MERCHANT_ID = process.env.PAYHERE_MERCHANT_ID ?? "";
const MERCHANT_SECRET = process.env.PAYHERE_MERCHANT_SECRET ?? "";
const SANDBOX = process.env.PAYHERE_SANDBOX !== "false";

export const PAYHERE_CHECKOUT_URL = SANDBOX
  ? "https://sandbox.payhere.lk/pay/checkout"
  : "https://www.payhere.lk/pay/checkout";

function md5upper(str: string): string {
  return crypto.createHash("md5").update(str).digest("hex").toUpperCase();
}

export interface PayhereParams {
  merchant_id: string;
  return_url: string;
  cancel_url: string;
  notify_url: string;
  order_id: string;
  items: string;
  currency: string;
  amount: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  country: string;
  hash: string;
}

export function buildPayhereParams(opts: {
  orderNumber: string;
  totalCents: number;
  items: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  baseUrl: string;
}): PayhereParams {
  const amount = (opts.totalCents / 100).toFixed(2);
  const currency = "LKR";
  const hash = md5upper(
    MERCHANT_ID + opts.orderNumber + amount + currency + md5upper(MERCHANT_SECRET)
  );

  return {
    merchant_id: MERCHANT_ID,
    return_url: `${opts.baseUrl}/checkout/success?order=${opts.orderNumber}`,
    cancel_url: `${opts.baseUrl}/checkout?cancelled=1`,
    notify_url: `${opts.baseUrl}/api/payhere/notify`,
    order_id: opts.orderNumber,
    items: opts.items,
    currency,
    amount,
    first_name: opts.firstName || "Customer",
    last_name: opts.lastName || ".",
    email: opts.email,
    phone: opts.phone || "0000000000",
    address: opts.address || "N/A",
    city: opts.city || "Colombo",
    country: "Sri Lanka",
    hash,
  };
}

export function verifyNotification(params: {
  merchant_id: string;
  order_id: string;
  payhere_amount: string;
  payhere_currency: string;
  status_code: string;
  md5sig: string;
}): boolean {
  if (!MERCHANT_SECRET) return false;
  const expected = md5upper(
    params.merchant_id +
      params.order_id +
      params.payhere_amount +
      params.payhere_currency +
      params.status_code +
      md5upper(MERCHANT_SECRET)
  );
  return expected === params.md5sig.toUpperCase();
}
