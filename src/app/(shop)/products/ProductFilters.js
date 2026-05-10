"use client";
import { useRouter, usePathname } from "next/navigation";
import { useState } from "react";

const SORT_OPTIONS = [
  { value: "newest", label: "Newest" },
  { value: "price_asc", label: "Price: Low to High" },
  { value: "price_desc", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
];

export default function ProductFilters({ categories, searchParams }) {
  const router = useRouter();
  const pathname = usePathname();
  const [minPrice, setMinPrice] = useState(searchParams.minPrice || "");
  const [maxPrice, setMaxPrice] = useState(searchParams.maxPrice || "");

  const update = (key, value) => {
    const sp = new URLSearchParams(searchParams);
    if (value) sp.set(key, value); else sp.delete(key);
    sp.delete("page");
    router.push(`${pathname}?${sp.toString()}`);
  };

  const applyPrice = () => {
    const sp = new URLSearchParams(searchParams);
    if (minPrice) sp.set("minPrice", minPrice); else sp.delete("minPrice");
    if (maxPrice) sp.set("maxPrice", maxPrice); else sp.delete("maxPrice");
    sp.delete("page");
    router.push(`${pathname}?${sp.toString()}`);
  };

  const clearAll = () => { setMinPrice(""); setMaxPrice(""); router.push(pathname); };

  const active = searchParams.category || searchParams.sort || searchParams.minPrice || searchParams.maxPrice;

  return (
    <div className="space-y-6">
      {active && (
        <button onClick={clearAll} className="text-xs font-semibold text-red-500 hover:text-red-700 flex items-center gap-1">✕ Clear all filters</button>
      )}

      {/* Sort */}
      <div>
        <h3 className="text-xs font-bold uppercase tracking-widest text-muted mb-3">Sort By</h3>
        <div className="space-y-1">
          {SORT_OPTIONS.map(o => (
            <button key={o.value} onClick={() => update("sort", o.value)}
              className={`w-full text-left text-sm px-3 py-2 rounded-lg transition-colors ${searchParams.sort === o.value ? "bg-ink text-cream font-semibold" : "text-ink hover:bg-cream"}`}>
              {o.label}
            </button>
          ))}
        </div>
      </div>

      {/* Categories */}
      <div>
        <h3 className="text-xs font-bold uppercase tracking-widest text-muted mb-3">Category</h3>
        <div className="space-y-1">
          <button onClick={() => update("category", "")}
            className={`w-full text-left text-sm px-3 py-2 rounded-lg transition-colors ${!searchParams.category ? "bg-ink text-cream font-semibold" : "text-ink hover:bg-cream"}`}>
            All Categories
          </button>
          {categories.map(c => (
            <button key={c._id} onClick={() => update("category", c.slug)}
              className={`w-full text-left text-sm px-3 py-2 rounded-lg capitalize transition-colors ${searchParams.category === c.slug ? "bg-brand text-white font-semibold" : "text-ink hover:bg-cream"}`}>
              {c.name}
            </button>
          ))}
        </div>
      </div>

      {/* Price range */}
      <div>
        <h3 className="text-xs font-bold uppercase tracking-widest text-muted mb-3">Price Range</h3>
        <div className="flex gap-2 mb-2">
          <input type="number" placeholder="Min" value={minPrice} onChange={e => setMinPrice(e.target.value)} className="input text-xs py-2 w-1/2" min={0} />
          <input type="number" placeholder="Max" value={maxPrice} onChange={e => setMaxPrice(e.target.value)} className="input text-xs py-2 w-1/2" min={0} />
        </div>
        <button onClick={applyPrice} className="w-full py-2 text-xs font-semibold rounded-xl bg-ink text-cream hover:bg-brand transition-colors">Apply Price</button>
      </div>
    </div>
  );
}
