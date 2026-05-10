import { connectDB } from "@/lib/db";
import Category from "@/models/Category";
import { requireAdmin, ok, err, toJSON } from "@/lib/utils";

export async function PUT(req, { params }) {
  const { error } = await requireAdmin();
  if (error) return error;
  try {
    await connectDB();
    const body = await req.json();
    const cat = await Category.findByIdAndUpdate(params.id, body, { new: true }).lean();
    if (!cat) return err("Not found", 404);
    return ok(toJSON(cat));
  } catch (e) { return err(e.message, 500); }
}

export async function DELETE(req, { params }) {
  const { error } = await requireAdmin();
  if (error) return error;
  try {
    await connectDB();
    await Category.findByIdAndUpdate(params.id, { isActive: false });
    return ok({ success: true });
  } catch (e) { return err(e.message, 500); }
}
