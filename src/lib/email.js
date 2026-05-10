import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);
const FROM = process.env.EMAIL_FROM || "LuxeShop <noreply@luxeshop.com>";
const BASE = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";

// ── Templates ────────────────────────────────────────────────────────────────

function baseTemplate(title, body) {
  return `
<!DOCTYPE html><html><body style="margin:0;padding:0;background:#f5f0e8;font-family:Georgia,serif;">
<div style="max-width:600px;margin:40px auto;background:#fff;border-radius:16px;overflow:hidden;border:1px solid #e5ddd0;">
  <div style="background:#0f0e0d;padding:24px 32px;">
    <span style="color:#f5f0e8;font-size:22px;font-weight:900;letter-spacing:-0.5px;">
      LUXE<span style="color:#c8440f;">SHOP</span>
    </span>
  </div>
  <div style="padding:32px;">${body}</div>
  <div style="padding:24px 32px;background:#f5f0e8;text-align:center;font-size:12px;color:#7a7065;">
    © ${new Date().getFullYear()} LuxeShop. All rights reserved.
  </div>
</div>
</body></html>`;
}

// ── Send helpers ──────────────────────────────────────────────────────────────

export async function sendVerificationEmail(email, name, token) {
  const link = `${BASE}/verify-email?token=${token}`;
  await resend.emails.send({
    from: FROM, to: email,
    subject: "Verify your LuxeShop account",
    html: baseTemplate("Verify Email", `
      <h2 style="color:#0f0e0d;margin-top:0;">Hi ${name}! 👋</h2>
      <p style="color:#7a7065;">Please verify your email to activate your LuxeShop account.</p>
      <a href="${link}" style="display:inline-block;margin:16px 0;padding:14px 32px;background:#c8440f;color:#fff;border-radius:999px;text-decoration:none;font-weight:700;">Verify Email</a>
      <p style="color:#7a7065;font-size:13px;">This link expires in 24 hours. If you didn't sign up, ignore this email.</p>
    `),
  });
}

export async function sendPasswordResetEmail(email, name, token) {
  const link = `${BASE}/forgot-password?token=${token}`;
  await resend.emails.send({
    from: FROM, to: email,
    subject: "Reset your LuxeShop password",
    html: baseTemplate("Reset Password", `
      <h2 style="color:#0f0e0d;margin-top:0;">Password Reset</h2>
      <p style="color:#7a7065;">Hi ${name}, click below to reset your password.</p>
      <a href="${link}" style="display:inline-block;margin:16px 0;padding:14px 32px;background:#c8440f;color:#fff;border-radius:999px;text-decoration:none;font-weight:700;">Reset Password</a>
      <p style="color:#7a7065;font-size:13px;">This link expires in 1 hour.</p>
    `),
  });
}

export async function sendOrderConfirmationEmail(email, order) {
  const itemsHtml = order.items.map(i =>
    `<tr><td style="padding:8px 0;border-bottom:1px solid #e5ddd0;">${i.name}</td><td style="padding:8px 0;border-bottom:1px solid #e5ddd0;text-align:center;">${i.qty}</td><td style="padding:8px 0;border-bottom:1px solid #e5ddd0;text-align:right;">$${(i.price * i.qty).toFixed(2)}</td></tr>`
  ).join("");

  await resend.emails.send({
    from: FROM, to: email,
    subject: `Order Confirmed — ${order.orderNumber}`,
    html: baseTemplate("Order Confirmation", `
      <h2 style="color:#0f0e0d;margin-top:0;">Your order is confirmed! 🎉</h2>
      <p style="color:#7a7065;">Order <strong>${order.orderNumber}</strong> has been placed.</p>
      <table style="width:100%;border-collapse:collapse;margin:16px 0;">
        <thead><tr style="background:#f5f0e8;"><th style="padding:8px;text-align:left;">Item</th><th style="padding:8px;text-align:center;">Qty</th><th style="padding:8px;text-align:right;">Price</th></tr></thead>
        <tbody>${itemsHtml}</tbody>
      </table>
      <p style="text-align:right;font-size:18px;font-weight:900;color:#c8440f;">Total: $${order.total.toFixed(2)}</p>
      <a href="${BASE}/orders/${order._id}" style="display:inline-block;margin:16px 0;padding:14px 32px;background:#c8440f;color:#fff;border-radius:999px;text-decoration:none;font-weight:700;">Track Order</a>
    `),
  });
}

export async function sendOrderStatusEmail(email, order) {
  const statusLabels = { confirmed:"Confirmed ✅", processing:"Processing 🔄", shipped:"Shipped 🚚", delivered:"Delivered 📦", cancelled:"Cancelled ❌" };
  await resend.emails.send({
    from: FROM, to: email,
    subject: `Order ${order.orderNumber} — ${statusLabels[order.status] || order.status}`,
    html: baseTemplate("Order Update", `
      <h2 style="color:#0f0e0d;margin-top:0;">Order Update</h2>
      <p style="color:#7a7065;">Your order <strong>${order.orderNumber}</strong> status has changed.</p>
      <div style="padding:16px;background:#f5f0e8;border-radius:12px;text-align:center;font-size:20px;font-weight:900;color:#c8440f;">${statusLabels[order.status] || order.status}</div>
      ${order.trackingNumber ? `<p style="color:#7a7065;margin-top:12px;">Tracking: <strong>${order.trackingNumber}</strong></p>` : ""}
      <a href="${BASE}/orders/${order._id}" style="display:inline-block;margin:16px 0;padding:14px 32px;background:#c8440f;color:#fff;border-radius:999px;text-decoration:none;font-weight:700;">View Order</a>
    `),
  });
}

export async function sendNewsletterEmail(emails, subject, html) {
  // Batch in groups of 50
  const chunks = [];
  for (let i = 0; i < emails.length; i += 50) chunks.push(emails.slice(i, i + 50));
  for (const chunk of chunks) {
    await resend.emails.send({ from: FROM, bcc: chunk, subject, html: baseTemplate(subject, html) });
  }
}
