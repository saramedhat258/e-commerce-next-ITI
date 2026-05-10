"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import { useState, useEffect } from "react";
import Image from "next/image";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session } = useSession();
  const [open, setOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [wishlistCount, setWishlistCount] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!session) return;
    fetch("/api/cart").then(r => r.json()).then(d => setCartCount(d.items?.length || 0)).catch(() => {});
    fetch("/api/wishlist").then(r => r.json()).then(d => setWishlistCount(d.products?.length || 0)).catch(() => {});
  }, [session, pathname]);

  const navLinks = [
    { href: "/products", label: "Products" },
    { href: "/products?featured=true", label: "Featured" },
  ];

  return (
    <nav className={`sticky top-0 z-50 transition-shadow ${scrolled ? "shadow-lg" : ""} bg-ink text-cream`}>
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between gap-6">
        {/* Logo */}
        <Link href="/" className="shrink-0 text-2xl font-black tracking-tight" style={{ fontFamily: "Georgia,serif" }}>
          LUXE<span className="text-brand">SHOP</span>
        </Link>

        {/* Search */}
        <form onSubmit={e => { e.preventDefault(); router.push(`/products?q=${e.target.q.value}`); }} className="hidden md:flex flex-1 max-w-sm">
          <div className="relative w-full">
            <input name="q" placeholder="Search products…" className="w-full pl-4 pr-10 py-2 rounded-full text-sm bg-white/10 border border-white/20 text-cream placeholder:text-cream/50 focus:outline-none focus:ring-2 focus:ring-brand/50 focus:bg-white/15 transition" />
            <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 text-cream/60 hover:text-cream">🔍</button>
          </div>
        </form>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map(({ href, label }) => (
            <Link key={href} href={href} className={`text-sm font-medium transition-colors hover:text-brand ${pathname === href ? "text-brand" : "text-cream/80"}`}>{label}</Link>
          ))}

          {session ? (
            <div className="flex items-center gap-3">
              {/* Wishlist */}
              <Link href="/wishlist" className="relative p-2 hover:text-brand transition-colors">
                ♡
                {wishlistCount > 0 && <span className="absolute -top-1 -right-1 w-4 h-4 bg-brand text-white text-[10px] font-black rounded-full flex items-center justify-center">{wishlistCount}</span>}
              </Link>
              {/* Cart */}
              <Link href="/cart" className="relative p-2 hover:text-brand transition-colors">
                🛒
                {cartCount > 0 && <span className="absolute -top-1 -right-1 w-4 h-4 bg-brand text-white text-[10px] font-black rounded-full flex items-center justify-center">{cartCount}</span>}
              </Link>
              {/* User dropdown */}
              <div className="relative group">
                <button className="flex items-center gap-2">
                  {session.user?.image
                    ? <Image src={session.user.image} alt="avatar" width={32} height={32} className="rounded-full border-2 border-brand" />
                    : <div className="w-8 h-8 rounded-full bg-brand flex items-center justify-center text-white text-xs font-bold">{session.user?.name?.[0]}</div>}
                </button>
                <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-2xl shadow-xl border border-border py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                  <div className="px-4 py-2 border-b border-border">
                    <p className="text-xs font-semibold text-ink truncate">{session.user?.name}</p>
                    <p className="text-xs text-muted truncate">{session.user?.email}</p>
                  </div>
                  <Link href="/profile" className="block px-4 py-2 text-sm text-ink hover:bg-cream transition-colors">My Profile</Link>
                  <Link href="/orders" className="block px-4 py-2 text-sm text-ink hover:bg-cream transition-colors">My Orders</Link>
                  {session.user?.role === "admin" && <Link href="/admin/dashboard" className="block px-4 py-2 text-sm text-brand font-semibold hover:bg-cream transition-colors">Admin Panel</Link>}
                  <button onClick={() => signOut({ callbackUrl: "/" })} className="w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-cream transition-colors">Sign Out</button>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link href="/cart" className="relative p-2 hover:text-brand transition-colors">🛒</Link>
              <Link href="/login" className="btn-primary text-xs px-4 py-2">Sign In</Link>
            </div>
          )}
        </div>

        {/* Mobile hamburger */}
        <button className="md:hidden p-2" onClick={() => setOpen(!open)}>
          <div className="w-5 space-y-1">
            <span className={`block h-0.5 bg-cream transition-all ${open ? "rotate-45 translate-y-1.5" : ""}`} />
            <span className={`block h-0.5 bg-cream transition-all ${open ? "opacity-0" : ""}`} />
            <span className={`block h-0.5 bg-cream transition-all ${open ? "-rotate-45 -translate-y-1.5" : ""}`} />
          </div>
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-[#1a1917] border-t border-white/10 px-6 py-4 space-y-4 animate-fadeIn">
          {navLinks.map(({ href, label }) => (
            <Link key={href} href={href} onClick={() => setOpen(false)} className="block text-sm text-cream/80 hover:text-brand py-1">{label}</Link>
          ))}
          <div className="flex items-center gap-4 pt-2 border-t border-white/10">
            <Link href="/cart" onClick={() => setOpen(false)} className="text-sm text-cream/80 hover:text-brand">🛒 Cart {cartCount > 0 && `(${cartCount})`}</Link>
            {session
              ? <button onClick={() => signOut()} className="text-sm text-red-400 hover:text-red-300">Sign Out</button>
              : <Link href="/login" onClick={() => setOpen(false)} className="text-sm text-brand font-semibold">Sign In</Link>}
          </div>
        </div>
      )}
    </nav>
  );
}
