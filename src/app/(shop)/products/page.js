import ProductCard from "@/components/shop/ProductCard";
import ProductFilters from "./ProductFilters";
import { connectDB } from "@/lib/db";
import Category from "@/models/Category";

export const metadata = { title: "Products" };

async function getCategories() {
  await connectDB();
  const cats = await Category.find({ isActive: true }).sort({ sortOrder: 1 }).lean();
  return JSON.parse(JSON.stringify(cats));
}

export default async function ProductsPage({ searchParams }) {
  const categories = await getCategories();
  const sp = new URLSearchParams(searchParams);
  const base = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
  const res = await fetch(`${base}/api/products?${sp.toString()}`, { next: { revalidate: 60 } });
  const { products = [], total = 0, pages = 1, page = 1 } = await res.json();

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <div className="mb-8">
        <h1 className="section-title">
          {searchParams.q ? `Results for "${searchParams.q}"` : searchParams.featured ? "Featured Products" : "All Products"}
        </h1>
        {total > 0 && <p className="text-muted text-sm mt-1">{total} products found</p>}
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar filters */}
        <aside className="w-full md:w-64 shrink-0">
          <ProductFilters categories={categories} searchParams={searchParams} />
        </aside>

        {/* Grid */}
        <div className="flex-1">
          {products.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-5xl mb-4">🔍</p>
              <p className="text-xl font-bold text-ink">No products found</p>
              <p className="text-muted text-sm mt-2">Try adjusting your filters or search term.</p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map(p => <ProductCard key={p.id || p._id} product={p} />)}
              </div>

              {/* Pagination */}
              {pages > 1 && (
                <div className="flex justify-center gap-2 mt-10">
                  {Array.from({ length: pages }, (_, i) => i + 1).map(p => (
                    <a key={p} href={`?${new URLSearchParams({ ...searchParams, page: p }).toString()}`}
                      className={`w-10 h-10 flex items-center justify-center rounded-xl text-sm font-semibold transition-colors ${p === page ? "bg-ink text-cream" : "bg-white border border-border text-ink hover:border-brand hover:text-brand"}`}>
                      {p}
                    </a>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
