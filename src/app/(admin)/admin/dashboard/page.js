import { connectDB } from "@/lib/db";
import Order from "@/models/Order";
import Product from "@/models/Product";
import User from "@/models/User";
import Link from "next/link";

export default async function AdminDashboard() {
  await connectDB();
  const [totalOrders, totalProducts, totalUsers, totalRevenue, recentOrders] = await Promise.all([
    Order.countDocuments(),
    Product.countDocuments({ isActive: true }),
    User.countDocuments({ isActive: true }),
    Order.aggregate([{ $match: { paymentStatus: "paid" } }, { $group: { _id: null, total: { $sum: "$total" } } }]),
    Order.find().sort({ createdAt: -1 }).limit(5).lean(),
  ]);

  const revenue = totalRevenue[0]?.total || 0;

  const stats = [
    { label: "Total Orders", value: totalOrders, icon: "📦", href: "/admin/orders", color: "bg-blue-50 text-blue-700" },
    { label: "Products", value: totalProducts, icon: "🛍️", href: "/admin/products", color: "bg-amber-50 text-amber-700" },
    { label: "Customers", value: totalUsers, icon: "👥", href: "/admin/users", color: "bg-purple-50 text-purple-700" },
    { label: "Revenue", value: `$${revenue.toFixed(0)}`, icon: "💰", href: "/admin/orders", color: "bg-green-50 text-green-700" },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-black text-ink" style={{ fontFamily: "Georgia,serif" }}>Dashboard</h1>
        <p className="text-sm text-muted mt-1">Welcome back, Admin.</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map(s => (
          <Link key={s.label} href={s.href} className="card p-5 hover:border-brand transition-colors group">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl mb-3 ${s.color}`}>{s.icon}</div>
            <p className="text-2xl font-black text-ink group-hover:text-brand transition-colors">{s.value}</p>
            <p className="text-xs text-muted mt-0.5">{s.label}</p>
          </Link>
        ))}
      </div>

      <div className="card p-6">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-black text-ink">Recent Orders</h2>
          <Link href="/admin/orders" className="text-sm text-brand hover:underline">View all →</Link>
        </div>
        <div className="space-y-3">
          {recentOrders.map(order => (
            <Link key={order._id} href={`/admin/orders`} className="flex items-center justify-between py-2 border-b border-border last:border-0 hover:text-brand transition-colors group">
              <div>
                <p className="text-sm font-semibold group-hover:text-brand">{order.orderNumber}</p>
                <p className="text-xs text-muted">{new Date(order.createdAt).toLocaleDateString()}</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold text-brand">${order.total?.toFixed(2)}</p>
                <span className={`text-xs px-2 py-0.5 rounded-full capitalize font-medium ${order.status === "delivered" ? "bg-green-100 text-green-700" : order.status === "cancelled" ? "bg-red-100 text-red-600" : "bg-blue-100 text-blue-700"}`}>{order.status}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
