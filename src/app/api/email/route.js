import { connectDB } from "@/lib/db";
import { Newsletter } from "@/models/Cart";
import { requireAdmin, ok, err } from "@/lib/utils";
import { sendNewsletterEmail } from "@/lib/email";

export async function POST(req) {
  try {
    await connectDB();
    const { email } = await req.json();
    if (!email) return err("Email required");
    await Newsletter.findOneAndUpdate({ email }, { isActive: true }, { upsert: true });
    return ok({ message: "Subscribed!" });
  } catch (e) { return err(e.message, 500); }
}

// Admin: blast newsletter
export async function PUT(req) {
  const { error } = await requireAdmin();
  if (error) return error;
  try {
    await connectDB();
    const { subject, html } = await req.json();
    const subs = await Newsletter.find({ isActive: true });
    const emails = subs.map(s => s.email);
    await sendNewsletterEmail(emails, subject, html);
    return ok({ sent: emails.length });
  } catch (e) { return err(e.message, 500); }
}
