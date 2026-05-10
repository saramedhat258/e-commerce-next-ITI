import Link from "next/link";
import { connectDB } from "@/lib/db";
import Product from "@/models/Product";
import Category from "@/models/Category";
import ProductCard from "@/components/shop/ProductCard";

async function getData() {
  await connectDB();
  const [featuredProducts, categories] = await Promise.all([
    Product.find({ isActive: true, isFeatured: true }).populate("category", "name slug").limit(8).lean(),
    Category.find({ isActive: true }).sort({ sortOrder: 1 }).limit(6).lean(),
  ]);
  return {
    featuredProducts: JSON.parse(JSON.stringify(featuredProducts)),
    categories: JSON.parse(JSON.stringify(categories)),
  };
}

export default async function HomePage() {
  const { featuredProducts, categories } = await getData();

  return (
    <>
      {/* Hero */}
      <section className="bg-ink text-cream relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-20 w-64 h-64 bg-gold/10 rounded-full blur-3xl translate-y-1/2" />
        <div className="max-w-7xl mx-auto px-6 py-24 md:py-36 relative">
          <div className="max-w-2xl">
            <span className="inline-block text-xs font-bold tracking-widest uppercase text-brand mb-5">✦ New Collection 2025</span>
            <h1 className="text-5xl md:text-7xl font-black leading-[0.95] mb-6" style={{ fontFamily: "Georgia,serif" }}>
              Shop the<br /><span className="text-brand">Finest</span><br />Products
            </h1>
            <p className="text-cream/60 text-lg mb-10 leading-relaxed max-w-md">
              Curated premium products across electronics, beauty, fashion and more.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/products" className="btn-primary">Shop Now →</Link>
              <Link href="/register" className="btn-secondary text-cream border-cream/40 hover:bg-cream hover:text-ink text-sm px-6 py-3 rounded-full font-semibold transition-colors">Create Account</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-brand text-white py-5">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          {[{ v: "500+", l: "Products" }, { v: "10k+", l: "Customers" }, { v: "50+", l: "Brands" }, { v: "4.9★", l: "Rating" }].map(({ v, l }) => (
            <div key={l}><div className="text-2xl font-black">{v}</div><div className="text-xs text-white/70 mt-0.5">{l}</div></div>
          ))}
        </div>
      </section>

      {/* Categories */}
      {categories.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 py-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="section-title">Shop by Category</h2>
            <Link href="/products" className="text-sm text-brand hover:underline font-medium">All Products →</Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((cat) => (
              <Link key={cat._id} href={`/products?category=${cat.slug}`}
                className="group card p-5 flex flex-col items-center gap-3 hover:border-brand hover:shadow-md transition-all text-center">
                <div className="w-12 h-12 rounded-full bg-brand/10 flex items-center justify-center text-2xl group-hover:bg-brand group-hover:text-white transition-all">
                  🏷️
                </div>
                <span className="text-sm font-semibold text-ink capitalize">{cat.name}</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Featured Products */}
      {featuredProducts.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 pb-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="section-title">Featured Products</h2>
            <Link href="/products?featured=true" className="text-sm text-brand hover:underline font-medium">See All →</Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {featuredProducts.map((p) => (
              <ProductCard key={p._id} product={{ ...p, id: p._id }} />
            ))}
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="bg-cream border-t border-border py-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="section-title mb-4">Ready to upgrade your lifestyle?</h2>
          <p className="text-muted mb-8">Join 10,000+ customers who trust LuxeShop for premium quality.</p>
          <Link href="/products" className="btn-primary text-base px-10 py-4">Browse All Products →</Link>
        </div>
      </section>
    </>
  );
}
