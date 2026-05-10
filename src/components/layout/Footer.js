import Link from "next/link";
import NewsletterForm from "@/components/shop/NewsletterForm";

export default function Footer() {
  return (
    <footer className="bg-ink text-cream mt-auto">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          <div className="md:col-span-2">
            <h3 className="text-2xl font-black mb-3" style={{ fontFamily: "Georgia,serif" }}>
              LUXE<span className="text-brand">SHOP</span>
            </h3>
            <p className="text-sm text-cream/60 leading-relaxed mb-6 max-w-xs">
              Curated premium products for the discerning buyer. Quality, style, and value in every item.
            </p>
            <NewsletterForm />
          </div>

          <div>
            <h4 className="text-xs font-bold tracking-widest uppercase mb-4 text-gold">Shop</h4>
            <ul className="space-y-2 text-sm text-cream/60">
              {[
                { href: "/products", label: "All Products" },
                { href: "/products?featured=true", label: "Featured" },
                { href: "/wishlist", label: "Wishlist" },
                { href: "/cart", label: "Cart" },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="hover:text-brand transition-colors">{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold tracking-widest uppercase mb-4 text-gold">Account</h4>
            <ul className="space-y-2 text-sm text-cream/60">
              {[
                { href: "/login", label: "Sign In" },
                { href: "/register", label: "Register" },
                { href: "/orders", label: "My Orders" },
                { href: "/profile", label: "Profile" },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="hover:text-brand transition-colors">{label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-cream/40">© {new Date().getFullYear()} LuxeShop. All rights reserved.</p>
          <div className="flex items-center gap-4 text-xs text-cream/40">
            <span>🔒 Secure Payments</span>
            <span>🚚 Fast Delivery</span>
            <span>↩️ Easy Returns</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
