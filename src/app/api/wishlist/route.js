import { connectDB } from "@/lib/db";
import { Wishlist } from "@/models/Cart";
import { requireAuth, ok, err } from "@/lib/utils";

export async function GET() {
  const { error, session } = await requireAuth();
  if (error) return error;
  try {
    await connectDB();
    const wl = await Wishlist.findOne({ user: session.user.id }).populate("products", "name thumbnail price comparePrice slug rating").lean();
    return ok({ products: wl?.products || [] });
  } catch (e) { return err(e.message, 500); }
}

// Toggle
export async function POST(req) {
  const { error, session } = await requireAuth();
  if (error) return error;
  try {
    await connectDB();
    const { productId } = await req.json();
    let wl = await Wishlist.findOne({ user: session.user.id });
    if (!wl) wl = await Wishlist.create({ user: session.user.id, products: [] });
    const idx = wl.products.indexOf(productId);
    if (idx >= 0) { wl.products.splice(idx, 1); }
    else { wl.products.push(productId); }
    await wl.save();
    return ok({ inWishlist: idx < 0 });
  } catch (e) { return err(e.message, 500); }
}
