import { connectDB } from "@/lib/db";
import User from "@/models/User";
import { requireAuth, ok, err } from "@/lib/utils";

export async function POST(req) {
  const { error, session } = await requireAuth();
  if (error) return error;
  try {
    await connectDB();
    const { subscription } = await req.json();
    await User.findByIdAndUpdate(session.user.id, { pushSubscription: subscription });
    return ok({ message: "Push notifications enabled" });
  } catch (e) { return err(e.message, 500); }
}

export async function DELETE(req) {
  const { error, session } = await requireAuth();
  if (error) return error;
  try {
    await connectDB();
    await User.findByIdAndUpdate(session.user.id, { pushSubscription: null });
    return ok({ message: "Push notifications disabled" });
  } catch (e) { return err(e.message, 500); }
}
