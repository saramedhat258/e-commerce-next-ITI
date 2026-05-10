import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import Order from "@/models/Order";
import Link from "next/link";
import { Badge } from "@/components/ui";

const statusColor = { pending:"yellow", confirmed:"blue", processing:"blue", shipped:"brand", delivered:"green", cancelled:"red" };

export default async function OrdersPage() {
  const session = await getServerSession(authOptions);
  await connectDB();
  const orders = await Order.find({ user: session.user.id }).sort({ createdAt: -1 }).lean();

  return (
    <div className="space-y-6">
      <h1 className="section-title">My Orders</h1>
      {orders.length === 0 ? (
        <div className="card p-12 text-center">
          <p className="text-5xl mb-4">📦</p>
          <h2 className="font-bold text-ink mb-2">No orders yet</h2>
          <Link href="/products" className="btn-primary mt-4 inline-block">Start Shopping</Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map(order => (
            <Link key={order._id} href={`/orders/${order._id}`} className="card p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-brand transition-colors group">
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <p className="font-black text-ink group-hover:text-brand transition-colors">{order.orderNumber}</p>
                  <Badge color={statusColor[order.status] || "gray"} className="capitalize">{order.status}</Badge>
                </div>
                <p className="text-sm text-muted">{order.items?.length} item(s) · {new Date(order.createdAt).toLocaleDateString()}</p>
              </div>
              <div className="text-right shrink-0">
                <p className="font-black text-brand text-lg">${order.total?.toFixed(2)}</p>
                <p className="text-xs text-muted capitalize">{order.paymentMethod}</p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
