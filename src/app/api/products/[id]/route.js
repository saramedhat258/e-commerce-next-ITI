import { connectDB } from "@/lib/db";
import Product from "@/models/Product";
import { requireAdmin, ok, err, toJSON } from "@/lib/utils";
import { getSession } from "@/lib/utils";

export async function GET(req, { params }) {
  try {
    await connectDB();
    // Accept both mongo id and slug
    const query = params.id.match(/^[a-f\d]{24}$/i)
      ? { _id: params.id }
      : { slug: params.id };
    const product = await Product.findOne(query).populate("category", "name slug").lean();
    if (!product) return err("Product not found", 404);
    return ok(toJSON(product));
  } catch (e) {
    return err(e.message, 500);
  }
}

export async function PUT(req, { params }) {
  const { error } = await requireAdmin();
  if (error) return error;
  try {
    await connectDB();
    const body = await req.json();
    const product = await Product.findByIdAndUpdate(params.id, body, { new: true, runValidators: true }).lean();
    if (!product) return err("Product not found", 404);
    return ok(toJSON(product));
  } catch (e) {
    return err(e.message, 500);
  }
}

export async function DELETE(req, { params }) {
  const { error } = await requireAdmin();
  if (error) return error;
  try {
    await connectDB();
    await Product.findByIdAndUpdate(params.id, { isActive: false });
    return ok({ success: true });
  } catch (e) {
    return err(e.message, 500);
  }
}

// POST /api/products/[id] — add review
export async function PATCH(req, { params }) {
  const session = await getSession();
  if (!session) return err("Unauthorized", 401);
  try {
    await connectDB();
    const { rating, comment } = await req.json();
    const product = await Product.findById(params.id);
    if (!product) return err("Product not found", 404);

    // Remove existing review from this user
    product.reviews = product.reviews.filter(r => r.user.toString() !== session.user.id);
    product.reviews.push({ user: session.user.id, userName: session.user.name, rating, comment });
    product.updateRating();
    await product.save();

    return ok({ rating: product.rating, numReviews: product.numReviews });
  } catch (e) {
    return err(e.message, 500);
  }
}
