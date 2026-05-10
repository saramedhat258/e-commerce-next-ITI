import { connectDB } from "@/lib/db";
import User from "@/models/User";
import { getSession, ok, err, toJSON } from "@/lib/utils";

export async function GET(req, { params }) {
  const session = await getSession();
  if (!session) return err("Unauthorized", 401);
  if (session.user.role !== "admin" && session.user.id !== params.id) return err("Forbidden", 403);
  try {
    await connectDB();
    const user = await User.findById(params.id).lean();
    if (!user) return err("Not found", 404);
    return ok(toJSON(user));
  } catch (e) { return err(e.message, 500); }
}

export async function PATCH(req, { params }) {
  const session = await getSession();
  if (!session) return err("Unauthorized", 401);

  const isAdmin = session.user.role === "admin";
  const isSelf = session.user.id === params.id;
  if (!isAdmin && !isSelf) return err("Forbidden", 403);

  try {
    await connectDB();
    const body = await req.json();

    // Only admin can change role / isActive
    const allowed = ["name", "phone", "avatar", "addresses", "newsletter"];
    if (isAdmin) allowed.push("role", "isActive");

    const update = {};
    for (const key of allowed) {
      if (body[key] !== undefined) update[key] = body[key];
    }

    const user = await User.findByIdAndUpdate(params.id, update, { new: true }).lean();
    if (!user) return err("Not found", 404);
    return ok(toJSON(user));
  } catch (e) { return err(e.message, 500); }
}
