import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";

const navLinks = [
  { href: "/admin/dashboard", label: "📊 Dashboard" },
  { href: "/admin/products", label: "🛍️ Products" },
  { href: "/admin/categories", label: "🏷️ Categories" },
  { href: "/admin/orders", label: "📦 Orders" },
  { href: "/admin/users", label: "👥 Users" },
];

export default async function AdminLayout({ children }) {
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== "admin") redirect("/");

  return (
    <div className="flex min-h-screen bg-gray-50">
      <aside className="w-56 bg-ink text-cream shrink-0 sticky top-0 h-screen overflow-y-auto">
        <div className="p-5 border-b border-white/10">
          <Link href="/" className="text-xl font-black" style={{ fontFamily: "Georgia,serif" }}>LUXE<span className="text-brand">SHOP</span></Link>
          <p className="text-xs text-cream/40 mt-0.5">Admin Panel</p>
        </div>
        <nav className="p-3 space-y-1">
          {navLinks.map(({ href, label }) => (
            <Link key={href} href={href} className="flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm text-cream/70 hover:text-cream hover:bg-white/10 transition-colors font-medium">{label}</Link>
          ))}
        </nav>
        <div className="p-5 border-t border-white/10 mt-auto absolute bottom-0 w-full">
          <Link href="/" className="text-xs text-cream/40 hover:text-cream transition-colors">← Back to Store</Link>
        </div>
      </aside>
      <main className="flex-1 overflow-y-auto">
        <div className="max-w-6xl mx-auto px-6 py-8">{children}</div>
      </main>
    </div>
  );
}
