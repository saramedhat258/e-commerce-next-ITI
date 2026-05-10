import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";

export default async function AccountLayout({ children }) {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/login");

  const links = [
    { href: "/profile", label: "👤 Profile" },
    { href: "/orders", label: "📦 My Orders" },
    { href: "/wishlist", label: "♡ Wishlist" },
  ];

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <div className="flex flex-col md:flex-row gap-8">
        <aside className="w-full md:w-56 shrink-0">
          <div className="card p-5">
            <div className="flex items-center gap-3 mb-5 pb-5 border-b border-border">
              <div className="w-10 h-10 rounded-full bg-brand/10 flex items-center justify-center text-brand font-black">{session.user?.name?.[0]}</div>
              <div className="min-w-0">
                <p className="text-sm font-bold text-ink truncate">{session.user?.name}</p>
                <p className="text-xs text-muted truncate">{session.user?.email}</p>
              </div>
            </div>
            <nav className="space-y-1">
              {links.map(({ href, label }) => (
                <Link key={href} href={href} className="block px-3 py-2 rounded-xl text-sm text-ink hover:bg-cream hover:text-brand font-medium transition-colors">{label}</Link>
              ))}
            </nav>
          </div>
        </aside>
        <main className="flex-1">{children}</main>
      </div>
    </div>
  );
}
