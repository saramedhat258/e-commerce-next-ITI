import { connectDB } from "@/lib/db";
import User from "@/models/User";
import { requireAdmin, ok, err, toJSON } from "@/lib/utils";

export async function GET() {
  const { error } = await requireAdmin();
  if (error) return error;
  try {
    await connectDB();
    const users = await User.find({}).sort({ createdAt: -1 }).lean();
    return ok(toJSON(users));
  } catch (e) { return err(e.message, 500); }
}
