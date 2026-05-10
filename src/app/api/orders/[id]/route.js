import { connectDB } from "@/lib/db";
import Order from "@/models/Order";
import User from "@/models/User";
import { getSession, requireAdmin, ok, err, toJSON } from "@/lib/utils";
import { sendOrderStatusEmail } from "@/lib/email";
import { broadcastPush } from "@/lib/webpush";

export async function GET(req, { params }) {
  const session = await getSession();
  if (!session) return err("Unauthorized", 401);
  try {
    await connectDB();
    const order = await Order.findById(params.id).populate("items.product", "name thumbnail slug").lean();
    if (!order) return err("Order not found", 404);
    // Only admin or the owner can view
    if (session.user.role !== "admin" && order.user?.toString() !== session.user.id) return err("Forbidden", 403);
    return ok(toJSON(order));
  } catch (e) { return err(e.message, 500); }
}

// Admin: update order status
export async function PATCH(req, { params }) {
  const { error } = await requireAdmin();
  if (error) return error;
  try {
    await connectDB();
    const { status, trackingNumber, note } = await req.json();
    const order = await Order.findById(params.id).populate("user");
    if (!order) return err("Order not found", 404);

    order.status = status;
    if (trackingNumber) order.trackingNumber = trackingNumber;
    if (status === "delivered") order.paymentStatus = "paid";
    order.statusHistory.push({ status, note: note || `Status updated to ${status}` });
    await order.save();

    // Email notification
    const emailTo = order.user?.email || order.guestEmail;
    if (emailTo) sendOrderStatusEmail(emailTo, order).catch(console.error);

    // Push notification
    if (order.user?.pushSubscription) {
      broadcastPush([order.user], { title: "LuxeShop Order Update", body: `Your order is now: ${status}`, url: `/orders/${order._id}` }).catch(console.error);
    }

    return ok(toJSON(order));
  } catch (e) { return err(e.message, 500); }
}
