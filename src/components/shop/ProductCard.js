"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useSession } from "next-auth/react";
import { Stars, Badge } from "@/components/ui";

export default function ProductCard({ product, onCartUpdate }) {
  const { data: session } = useSession();
  const [inWishlist, setInWishlist] = useState(product.inWishlist || false);
  const [adding, setAdding] = useState(false);

  const discountPct = product.comparePrice > product.price
    ? Math.round(((product.comparePrice - product.price) / product.comparePrice) * 100) : 0;

  const toggleWishlist = async (e) => {
    e.preventDefault();
    if (!session) { window.location.href = "/login"; return; }
    const res = await fetch("/api/wishlist", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ productId: product.id || product._id }),
    });
    const data = await res.json();
    setInWishlist(data.inWishlist);
  };

  const addToCart = async (e) => {
    e.preventDefault();
    if (!session) { window.location.href = "/login"; return; }
    setAdding(true);
    await fetch("/api/cart", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ productId: product.id || product._id, qty: 1 }),
    });
    setAdding(false);
    onCartUpdate?.();
  };

  return (
    <Link href={`/products/${product.slug}`} className="group card overflow-hidden flex flex-col hover:shadow-lg transition-shadow duration-300">
      {/* Image */}
      <div className="relative h-56 bg-gray-50 overflow-hidden">
        <Image
          src={product.thumbnail || product.images?.[0] || "https://cdn.dummyjson.com/product-images/1/thumbnail.jpg"}
          alt={product.name}
          fill sizes="(max-width:768px)100vw,25vw"
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {discountPct > 0 && (
          <Badge color="brand" className="absolute top-3 left-3">-{discountPct}%</Badge>
        )}
        {product.stock === 0 && (
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <Badge color="gray">Out of Stock</Badge>
          </div>
        )}
        <button
          onClick={toggleWishlist}
          className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-all shadow-md ${inWishlist ? "bg-brand text-white" : "bg-white text-muted hover:text-brand"}`}
        >
          {inWishlist ? "♥" : "♡"}
        </button>
      </div>

      {/* Info */}
      <div className="p-4 flex flex-col flex-1">
        {product.brand && <p className="text-xs text-muted font-medium uppercase tracking-wider mb-1">{product.brand}</p>}
        <h3 className="text-sm font-semibold text-ink leading-snug mb-2 line-clamp-2 flex-1">{product.name}</h3>

        <div className="flex items-center gap-1.5 mb-3">
          <Stars rating={product.rating || 0} />
          <span className="text-xs text-muted">({product.numReviews || 0})</span>
        </div>

        <div className="flex items-center gap-2 mb-3">
          <span className="text-lg font-black text-brand">${product.price?.toFixed(2)}</span>
          {product.comparePrice > product.price && (
            <span className="text-sm line-through text-muted">${product.comparePrice?.toFixed(2)}</span>
          )}
        </div>

        <button
          onClick={addToCart}
          disabled={adding || product.stock === 0}
          className="w-full py-2 text-xs font-semibold rounded-xl bg-ink text-cream hover:bg-brand transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {adding ? "Adding…" : product.stock === 0 ? "Out of Stock" : "Add to Cart"}
        </button>
      </div>
    </Link>
  );
}
