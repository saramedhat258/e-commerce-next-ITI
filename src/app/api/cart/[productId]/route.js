import { connectDB } from "@/lib/db";
import { Cart } from "@/models/Cart";
import { getSession, ok, err } from "@/lib/utils";

export async function PUT(req, { params }) {
  const session = await getSession();
  if (!session) return err("Unauthorized", 401);
  try {
    await connectDB();
    const { qty } = await req.json();
    const cart = await Cart.findOne({ user: session.user.id });
    if (!cart) return err("Cart not found", 404);
    const item = cart.items.find(i => i.product.toString() === params.productId);
    if (!item) return err("Item not in cart", 404);
    if (qty <= 0) {
      cart.items = cart.items.filter(i => i.product.toString() !== params.productId);
    } else {
      item.qty = qty;
    }
    await cart.save();
    return ok({ success: true });
  } catch (e) { return err(e.message, 500); }
}

export async function DELETE(req, { params }) {
  const session = await getSession();
  if (!session) return err("Unauthorized", 401);
  try {
    await connectDB();
    const cart = await Cart.findOne({ user: session.user.id });
    if (cart) {
      cart.items = cart.items.filter(i => i.product.toString() !== params.productId);
      await cart.save();
    }
    return ok({ success: true });
  } catch (e) { return err(e.message, 500); }
}
