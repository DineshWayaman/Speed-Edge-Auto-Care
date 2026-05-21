import "server-only";
import { Resend } from "resend";
import { formatLKR } from "@/lib/utils/currency";

// Lazy-init: Resend throws at construction with an empty key, so only
// instantiate when actually sending. Callers are already gated on RESEND_API_KEY.
function getResend() {
  return new Resend(process.env.RESEND_API_KEY!);
}
const FROM = process.env.RESEND_FROM || "orders@speededgeautocare.lk";
const BASE_URL = process.env.NEXTAUTH_URL || "https://www.speededgeautocare.lk";

function baseTemplate(content: string) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Speed Edge Auto Care</title>
</head>
<body style="margin:0;padding:0;background:#060608;font-family:'Segoe UI',sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#060608;padding:32px 16px;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#111114;border-radius:12px;border:1px solid #1C1C21;overflow:hidden;">
          <!-- Header -->
          <tr>
            <td style="background:#0E0E10;padding:20px 32px;border-bottom:1px solid #1C1C21;">
              <p style="margin:0;font-size:20px;font-weight:700;color:#F2F2F2;letter-spacing:1px;">SPEED EDGE</p>
              <p style="margin:2px 0 0;font-size:10px;color:#E8A000;letter-spacing:3px;text-transform:uppercase;">Auto Care</p>
            </td>
          </tr>
          <!-- Body -->
          <tr>
            <td style="padding:32px;">
              ${content}
            </td>
          </tr>
          <!-- Footer -->
          <tr>
            <td style="background:#0E0E10;padding:20px 32px;border-top:1px solid #1C1C21;text-align:center;">
              <p style="margin:0;font-size:12px;color:#555569;">
                Speed Edge Auto Care &bull; Colombo, Sri Lanka<br />
                <a href="${BASE_URL}" style="color:#E8A000;text-decoration:none;">${BASE_URL}</a>
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function h1(text: string) {
  return `<h1 style="margin:0 0 16px;font-size:24px;color:#F2F2F2;">${text}</h1>`;
}

function p(text: string) {
  return `<p style="margin:0 0 12px;font-size:14px;color:#888899;line-height:1.6;">${text}</p>`;
}

function btn(href: string, label: string) {
  return `<a href="${href}" style="display:inline-block;margin-top:8px;background:#E8A000;color:#000;font-weight:700;font-size:14px;padding:12px 24px;border-radius:8px;text-decoration:none;">${label}</a>`;
}

// ─── Order Confirmation ───────────────────────────────────────────────────────

interface OrderItem {
  productName: string;
  quantity: number;
  unitCents: number;
  totalCents: number;
}

interface OrderConfirmationArgs {
  to: string;
  name: string;
  orderNumber: string;
  items: OrderItem[];
  subtotalCents: number;
  shippingCents: number;
  discountCents: number;
  totalCents: number;
  paymentMethod: string;
}

export async function sendOrderConfirmation(args: OrderConfirmationArgs) {
  const rows = args.items.map((i) =>
    `<tr>
      <td style="padding:8px 0;font-size:13px;color:#F2F2F2;">${i.productName}</td>
      <td style="padding:8px 0;font-size:13px;color:#888899;text-align:center;">×${i.quantity}</td>
      <td style="padding:8px 0;font-size:13px;color:#F2F2F2;text-align:right;">${formatLKR(i.totalCents)}</td>
    </tr>`
  ).join("");

  const content = `
    ${h1("Order Confirmed!")}
    ${p(`Hi ${args.name}, thank you for your order. We've received it and will process it shortly.`)}
    <div style="background:#0E0E10;border-radius:8px;padding:16px;margin:16px 0;">
      <p style="margin:0 0 4px;font-size:12px;color:#555569;text-transform:uppercase;letter-spacing:1px;">Order Number</p>
      <p style="margin:0;font-size:18px;color:#E8A000;font-weight:700;font-family:monospace;">${args.orderNumber}</p>
    </div>
    <table width="100%" cellpadding="0" cellspacing="0" style="margin:16px 0;">
      <thead>
        <tr style="border-bottom:1px solid #1C1C21;">
          <th style="padding:8px 0;font-size:11px;color:#555569;text-align:left;text-transform:uppercase;">Product</th>
          <th style="padding:8px 0;font-size:11px;color:#555569;text-align:center;text-transform:uppercase;">Qty</th>
          <th style="padding:8px 0;font-size:11px;color:#555569;text-align:right;text-transform:uppercase;">Total</th>
        </tr>
      </thead>
      <tbody>${rows}</tbody>
      <tfoot style="border-top:1px solid #1C1C21;">
        <tr>
          <td colspan="2" style="padding:8px 0;font-size:13px;color:#888899;">Subtotal</td>
          <td style="padding:8px 0;font-size:13px;color:#F2F2F2;text-align:right;">${formatLKR(args.subtotalCents)}</td>
        </tr>
        ${args.shippingCents > 0 ? `<tr><td colspan="2" style="padding:4px 0;font-size:13px;color:#888899;">Shipping</td><td style="font-size:13px;color:#F2F2F2;text-align:right;">${formatLKR(args.shippingCents)}</td></tr>` : ""}
        ${args.discountCents > 0 ? `<tr><td colspan="2" style="padding:4px 0;font-size:13px;color:#888899;">Discount</td><td style="font-size:13px;color:#E8A000;text-align:right;">-${formatLKR(args.discountCents)}</td></tr>` : ""}
        <tr>
          <td colspan="2" style="padding:8px 0;font-size:15px;font-weight:700;color:#F2F2F2;">Total</td>
          <td style="padding:8px 0;font-size:15px;font-weight:700;color:#E8A000;text-align:right;">${formatLKR(args.totalCents)}</td>
        </tr>
      </tfoot>
    </table>
    ${p(`Payment Method: <strong style="color:#F2F2F2;">${args.paymentMethod.replace("_", " ").toUpperCase()}</strong>`)}
    ${btn(`${BASE_URL}/orders/${args.orderNumber}`, "Track Your Order")}
  `;

  return getResend().emails.send({
    from: FROM,
    to: args.to,
    subject: `Order Confirmed — ${args.orderNumber}`,
    html: baseTemplate(content),
  });
}

// ─── Order Status Update ──────────────────────────────────────────────────────

const STATUS_LABELS: Record<string, string> = {
  PROCESSING: "Your order is being processed",
  SHIPPED: "Your order has been shipped",
  DELIVERED: "Your order has been delivered",
  CANCELLED: "Your order has been cancelled",
};

export async function sendOrderStatusUpdate(args: {
  to: string;
  name: string;
  orderNumber: string;
  status: string;
  trackingNumber?: string;
  note?: string;
}) {
  const label = STATUS_LABELS[args.status] ?? `Order status updated to ${args.status}`;

  const content = `
    ${h1(label)}
    ${p(`Hi ${args.name}, here's an update on your order.`)}
    <div style="background:#0E0E10;border-radius:8px;padding:16px;margin:16px 0;">
      <p style="margin:0 0 4px;font-size:12px;color:#555569;text-transform:uppercase;letter-spacing:1px;">Order Number</p>
      <p style="margin:0 0 8px;font-size:18px;color:#E8A000;font-weight:700;font-family:monospace;">${args.orderNumber}</p>
      <p style="margin:0;font-size:12px;color:#555569;text-transform:uppercase;letter-spacing:1px;">Status</p>
      <p style="margin:2px 0 0;font-size:14px;color:#F2F2F2;font-weight:600;">${args.status}</p>
      ${args.trackingNumber ? `<p style="margin:8px 0 0;font-size:12px;color:#555569;">Tracking: <span style="color:#F2F2F2;font-family:monospace;">${args.trackingNumber}</span></p>` : ""}
    </div>
    ${args.note ? p(args.note) : ""}
    ${btn(`${BASE_URL}/orders/${args.orderNumber}`, "View Order")}
  `;

  return getResend().emails.send({
    from: FROM,
    to: args.to,
    subject: `Order Update — ${args.orderNumber} — ${args.status}`,
    html: baseTemplate(content),
  });
}

// ─── Password Reset ───────────────────────────────────────────────────────────

export async function sendPasswordReset(args: { to: string; name: string; token: string }) {
  const resetUrl = `${BASE_URL}/reset-password?token=${args.token}`;

  const content = `
    ${h1("Reset Your Password")}
    ${p(`Hi ${args.name}, we received a request to reset your password.`)}
    ${p("Click the button below to set a new password. This link expires in 1 hour.")}
    ${btn(resetUrl, "Reset Password")}
    ${p(`Or copy this link: <a href="${resetUrl}" style="color:#E8A000;">${resetUrl}</a>`)}
    ${p('<span style="color:#555569;font-size:12px;">If you didn\'t request this, you can safely ignore this email.</span>')}
  `;

  return getResend().emails.send({
    from: FROM,
    to: args.to,
    subject: "Reset your Speed Edge password",
    html: baseTemplate(content),
  });
}
