import { connectDB } from "@/lib/db";
import Category from "@/models/Category";
import { requireAdmin, ok, err, toJSON, slugify } from "@/lib/utils";

export async function GET() {
  try {
    await connectDB();
    const cats = await Category.find({ isActive: true }).sort({ sortOrder: 1, name: 1 }).lean();
    return ok(toJSON(cats));
  } catch (e) { return err(e.message, 500); }
}

export async function POST(req) {
  const { error } = await requireAdmin();
  if (error) return error;
  try {
    await connectDB();
    const body = await req.json();
    if (!body.slug) body.slug = slugify(body.name);
    const cat = await Category.create(body);
    return ok(toJSON(cat), 201);
  } catch (e) { return err(e.message, 500); }
}
