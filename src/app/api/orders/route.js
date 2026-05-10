import { connectDB } from "@/lib/db";
import Order from "@/models/Order";
import Product from "@/models/Product";
import { Cart } from "@/models/Cart";
import { getSession, requireAdmin, ok, err, toJSON } from "@/lib/utils";
import { sendOrderConfirmationEmail } from "@/lib/email";

export async function GET(req) {
  const session = await getSession();
  if (!session) return err("Unauthorized", 401);

  try {
    await connectDB();
    const sp = req.nextUrl.searchParams;

    let filter = {};
    // Admin sees all; customer sees only their own
    if (session.user.role === "admin") {
      const status = sp.get("status");
      if (status) filter.status = status;
    } else {
      filter.user = session.user.id;
    }

    const orders = await Order.find(filter).sort({ createdAt: -1 }).populate("items.product", "name thumbnail").lean();
    return ok(toJSON(orders));
  } catch (e) { return err(e.message, 500); }
}

export async function POST(req) {
  const session = await getSession();
  try {
    await connectDB();
    const body = await req.json();
    const { items, shippingAddress, paymentMethod, guestEmail, notes } = body;

    if (!items?.length) return err("Cart is empty");
    if (!shippingAddress) return err("Shipping address required");
    if (!["stripe", "paypal", "cod"].includes(paymentMethod)) return err("Invalid payment method");

    // Validate stock + compute prices
    let subtotal = 0;
    const orderItems = [];
    for (const { productId, qty } of items) {
      const p = await Product.findById(productId);
      if (!p || !p.isActive) return err(`Product not available`);
      if (p.stock < qty) return err(`Not enough stock for ${p.name}`);
      p.stock -= qty;
      await p.save();
      orderItems.push({ product: p._id, name: p.name, thumbnail: p.thumbnail, price: p.price, qty });
      subtotal += p.price * qty;
    }

    const shippingCost = subtotal >= 50 ? 0 : 5.99;
    const tax = +(subtotal * 0.08).toFixed(2);
    const total = +(subtotal + shippingCost + tax).toFixed(2);

    const order = await Order.create({
      user: session?.user?.id || null,
      guestEmail: session ? null : guestEmail,
      items: orderItems,
      shippingAddress,
      paymentMethod,
      subtotal: +subtotal.toFixed(2),
      shippingCost,
      tax,
      total,
      notes,
      status: paymentMethod === "cod" ? "confirmed" : "pending",
      paymentStatus: paymentMethod === "cod" ? "pending" : "pending",
      statusHistory: [{ status: paymentMethod === "cod" ? "confirmed" : "pending", note: "Order placed" }],
    });

    // Clear cart for logged-in users
    if (session?.user?.id) await Cart.findOneAndDelete({ user: session.user.id });

    // Send confirmation email
    const emailTo = session?.user?.email || guestEmail;
    if (emailTo) {
      await sendOrderConfirmationEmail(emailTo, order).catch(console.error);
    }

    return ok(toJSON(order), 201);
  } catch (e) { return err(e.message, 500); }
}
