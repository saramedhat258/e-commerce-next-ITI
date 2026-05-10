import { connectDB } from "@/lib/db";
import { Cart } from "@/models/Cart";
import Product from "@/models/Product";
import { getSession, ok, err } from "@/lib/utils";

export async function GET() {
  const session = await getSession();
  if (!session) return ok({ items: [] });
  try {
    await connectDB();
    const cart = await Cart.findOne({ user: session.user.id }).populate("items.product", "name thumbnail price stock slug").lean();
    return ok(cart || { items: [] });
  } catch (e) { return err(e.message, 500); }
}

export async function POST(req) {
  const session = await getSession();
  if (!session) return err("Sign in to use cart", 401);
  try {
    await connectDB();
    const { productId, qty = 1 } = await req.json();
    const product = await Product.findById(productId);
    if (!product || !product.isActive) return err("Product not found", 404);
    if (product.stock < qty) return err("Insufficient stock", 400);

    let cart = await Cart.findOne({ user: session.user.id });
    if (!cart) cart = await Cart.create({ user: session.user.id, items: [] });

    const idx = cart.items.findIndex(i => i.product.toString() === productId);
    if (idx >= 0) {
      cart.items[idx].qty = Math.min(cart.items[idx].qty + qty, product.stock);
    } else {
      cart.items.push({ product: productId, qty, price: product.price });
    }
    await cart.save();
    return ok({ success: true });
  } catch (e) { return err(e.message, 500); }
}

export async function DELETE() {
  const session = await getSession();
  if (!session) return err("Unauthorized", 401);
  try {
    await connectDB();
    await Cart.findOneAndDelete({ user: session.user.id });
    return ok({ success: true });
  } catch (e) { return err(e.message, 500); }
}
