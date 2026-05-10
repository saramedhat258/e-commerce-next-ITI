import { notFound } from "next/navigation";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import Order from "@/models/Order";
import Link from "next/link";
import Image from "next/image";
import { Badge } from "@/components/ui";

const statusColor = { pending:"yellow", confirmed:"blue", processing:"blue", shipped:"brand", delivered:"green", cancelled:"red" };

const STEPS = ["pending", "confirmed", "processing", "shipped", "delivered"];

export default async function OrderDetailPage({ params }) {
  const session = await getServerSession(authOptions);
  await connectDB();
  const order = await Order.findById(params.id).lean();
  if (!order) notFound();
  if (session.user.role !== "admin" && order.user?.toString() !== session.user.id) notFound();

  const stepIdx = STEPS.indexOf(order.status);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="section-title">{order.orderNumber}</h1>
          <p className="text-sm text-muted mt-1">Placed {new Date(order.createdAt).toLocaleDateString("en-US", { dateStyle: "long" })}</p>
        </div>
        <Badge color={statusColor[order.status] || "gray"} className="capitalize text-sm px-4 py-1.5">{order.status}</Badge>
      </div>

      {/* Tracker */}
      {order.status !== "cancelled" && (
        <div className="card p-5">
          <div className="flex items-center">
            {STEPS.map((s, i) => (
              <div key={s} className="flex-1 flex flex-col items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold mb-2 ${i <= stepIdx ? "bg-brand text-white" : "bg-gray-100 text-gray-400"}`}>
                  {i < stepIdx ? "✓" : i + 1}
                </div>
                <p className={`text-xs capitalize text-center hidden sm:block ${i <= stepIdx ? "font-semibold text-ink" : "text-muted"}`}>{s}</p>
                {i < STEPS.length - 1 && <div className={`h-0.5 absolute w-full ${i < stepIdx ? "bg-brand" : "bg-gray-100"}`} style={{ display: "none" }} />}
              </div>
            ))}
          </div>
          {order.trackingNumber && <p className="text-sm text-muted mt-4 text-center">Tracking: <strong className="text-ink">{order.trackingNumber}</strong></p>}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Items */}
        <div className="lg:col-span-2 card p-5">
          <h2 className="font-black text-ink mb-4">Items</h2>
          <div className="space-y-4">
            {order.items?.map((item, i) => (
              <div key={i} className="flex gap-4">
                <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-gray-50 shrink-0">
                  {item.thumbnail && <Image src={item.thumbnail} alt={item.name} fill sizes="64px" className="object-cover" />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-ink">{item.name}</p>
                  <p className="text-xs text-muted">×{item.qty} · ${item.price?.toFixed(2)} each</p>
                </div>
                <p className="font-bold text-ink shrink-0">${(item.price * item.qty).toFixed(2)}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Summary + Address */}
        <div className="space-y-4">
          <div className="card p-5">
            <h2 className="font-black text-ink mb-3">Summary</h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-muted">Subtotal</span><span>${order.subtotal?.toFixed(2)}</span></div>
              <div className="flex justify-between"><span className="text-muted">Shipping</span><span>{order.shippingCost === 0 ? "Free" : `$${order.shippingCost?.toFixed(2)}`}</span></div>
              <div className="flex justify-between"><span className="text-muted">Tax</span><span>${order.tax?.toFixed(2)}</span></div>
              <div className="flex justify-between font-black text-brand text-base pt-2 border-t border-border"><span>Total</span><span>${order.total?.toFixed(2)}</span></div>
            </div>
            <div className="mt-3 pt-3 border-t border-border">
              <p className="text-xs text-muted">Payment: <span className="font-semibold text-ink capitalize">{order.paymentMethod}</span></p>
              <p className="text-xs text-muted mt-1">Status: <Badge color={order.paymentStatus === "paid" ? "green" : "yellow"} className="ml-1">{order.paymentStatus}</Badge></p>
            </div>
          </div>
          <div className="card p-5">
            <h2 className="font-black text-ink mb-3">Shipping Address</h2>
            <div className="text-sm text-muted space-y-0.5">
              <p className="font-semibold text-ink">{order.shippingAddress?.fullName}</p>
              <p>{order.shippingAddress?.line1}</p>
              {order.shippingAddress?.line2 && <p>{order.shippingAddress.line2}</p>}
              <p>{order.shippingAddress?.city}, {order.shippingAddress?.state} {order.shippingAddress?.zip}</p>
              <p>{order.shippingAddress?.country}</p>
              {order.shippingAddress?.phone && <p>{order.shippingAddress.phone}</p>}
            </div>
          </div>
        </div>
      </div>

      <Link href="/orders" className="inline-block text-sm text-muted hover:text-ink transition-colors">← Back to Orders</Link>
    </div>
  );
}
