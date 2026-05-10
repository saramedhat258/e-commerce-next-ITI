"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useSession } from "next-auth/react";
import { Stars, Button, Badge, Toast } from "@/components/ui";
import ProductCard from "@/components/shop/ProductCard";
import { useToast } from "@/hooks/useToast";

export default function ProductDetailClient({ product, related }) {
  const { data: session } = useSession();
  const [activeImg, setActiveImg] = useState(product.thumbnail || product.images?.[0]);
  const [qty, setQty] = useState(1);
  const [adding, setAdding] = useState(false);
  const [inWishlist, setInWishlist] = useState(false);
  const [review, setReview] = useState({ rating: 5, comment: "" });
  const [submittingReview, setSubmittingReview] = useState(false);
  const { toast, show: showToast, hide } = useToast();

  const discountPct = product.comparePrice > product.price
    ? Math.round(((product.comparePrice - product.price) / product.comparePrice) * 100) : 0;

  const addToCart = async () => {
    if (!session) { window.location.href = "/login"; return; }
    setAdding(true);
    const res = await fetch("/api/cart", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ productId: product._id, qty }),
    });
    setAdding(false);
    showToast(res.ok ? "Added to cart!" : "Failed to add to cart", res.ok ? "success" : "error");
  };

  const toggleWishlist = async () => {
    if (!session) { window.location.href = "/login"; return; }
    const res = await fetch("/api/wishlist", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ productId: product._id }),
    });
    const data = await res.json();
    setInWishlist(data.inWishlist);
    showToast(data.inWishlist ? "Added to wishlist ♥" : "Removed from wishlist", "info");
  };

  const submitReview = async (e) => {
    e.preventDefault();
    if (!session) { window.location.href = "/login"; return; }
    setSubmittingReview(true);
    const res = await fetch(`/api/products/${product._id}`, {
      method: "PATCH", headers: { "Content-Type": "application/json" },
      body: JSON.stringify(review),
    });
    setSubmittingReview(false);
    showToast(res.ok ? "Review submitted!" : "Failed to submit review", res.ok ? "success" : "error");
  };

  const images = [product.thumbnail, ...(product.images || [])].filter(Boolean).slice(0, 5);

  return (
    <>
      {toast && <Toast message={toast.message} type={toast.type} onClose={hide} />}

      <div className="max-w-7xl mx-auto px-6 py-10">
        {/* Breadcrumb */}
        <nav className="text-sm text-muted mb-8 flex items-center gap-2 flex-wrap">
          <Link href="/" className="hover:text-brand">Home</Link> /
          <Link href="/products" className="hover:text-brand">Products</Link> /
          {product.category?.name && <><Link href={`/products?category=${product.category.slug}`} className="hover:text-brand capitalize">{product.category.name}</Link> /</>}
          <span className="text-ink font-medium truncate max-w-xs">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Images */}
          <div>
            <div className="relative h-[420px] rounded-2xl overflow-hidden bg-white border border-border mb-4">
              <Image src={activeImg} alt={product.name} fill sizes="(max-width:1024px)100vw,50vw" className="object-contain p-6" priority />
              {discountPct > 0 && <Badge color="brand" className="absolute top-4 left-4">-{discountPct}% OFF</Badge>}
            </div>
            {images.length > 1 && (
              <div className="flex gap-3 flex-wrap">
                {images.map((img, i) => (
                  <button key={i} onClick={() => setActiveImg(img)}
                    className={`relative w-16 h-16 rounded-xl overflow-hidden border-2 transition-all ${activeImg === img ? "border-brand" : "border-border hover:border-brand/50"}`}>
                    <Image src={img} alt="" fill sizes="64px" className="object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details */}
          <div>
            {product.brand && <p className="text-xs font-bold uppercase tracking-widest text-muted mb-2">{product.brand}</p>}
            <h1 className="text-3xl font-black text-ink mb-3 leading-tight" style={{ fontFamily: "Georgia,serif" }}>{product.name}</h1>

            <div className="flex items-center gap-3 mb-4">
              <Stars rating={product.rating} size="md" />
              <span className="text-sm text-muted">{product.rating} ({product.numReviews} reviews)</span>
            </div>

            <div className="flex items-baseline gap-3 mb-5">
              <span className="text-4xl font-black text-brand">${product.price?.toFixed(2)}</span>
              {product.comparePrice > product.price && <span className="text-xl line-through text-muted">${product.comparePrice?.toFixed(2)}</span>}
            </div>

            <p className="text-muted leading-relaxed mb-6">{product.description}</p>

            <div className="flex items-center gap-2 mb-6">
              <span className={`w-2 h-2 rounded-full ${product.stock > 0 ? "bg-green-500" : "bg-red-500"}`} />
              <span className="text-sm font-medium">{product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}</span>
            </div>

            {product.stock > 0 && (
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-2 border border-border rounded-xl p-1">
                  <button onClick={() => setQty(q => Math.max(1, q - 1))} className="w-8 h-8 flex items-center justify-center hover:bg-cream rounded-lg transition-colors font-bold">−</button>
                  <span className="w-8 text-center text-sm font-bold">{qty}</span>
                  <button onClick={() => setQty(q => Math.min(product.stock, q + 1))} className="w-8 h-8 flex items-center justify-center hover:bg-cream rounded-lg transition-colors font-bold">+</button>
                </div>
              </div>
            )}

            <div className="flex gap-3">
              <Button onClick={addToCart} loading={adding} disabled={product.stock === 0} className="flex-1">
                {product.stock === 0 ? "Out of Stock" : "Add to Cart"}
              </Button>
              <Button variant="outline" onClick={toggleWishlist} className={inWishlist ? "bg-brand text-white border-brand" : ""}>
                {inWishlist ? "♥" : "♡"}
              </Button>
            </div>

            {product.tags?.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-6">
                {product.tags.map(t => <Badge key={t} color="gray">{t}</Badge>)}
              </div>
            )}
          </div>
        </div>

        {/* Reviews */}
        <section className="mt-16 border-t border-border pt-12">
          <h2 className="section-title mb-8">Customer Reviews</h2>
          {product.reviews?.length > 0 ? (
            <div className="space-y-4 mb-8">
              {product.reviews.map((r, i) => (
                <div key={i} className="card p-5">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-8 rounded-full bg-brand/10 flex items-center justify-center text-xs font-bold text-brand">{r.userName?.[0]}</div>
                    <div>
                      <p className="text-sm font-semibold text-ink">{r.userName}</p>
                      <Stars rating={r.rating} />
                    </div>
                  </div>
                  {r.comment && <p className="text-sm text-muted mt-2">{r.comment}</p>}
                </div>
              ))}
            </div>
          ) : <p className="text-muted text-sm mb-8">No reviews yet. Be the first to review!</p>}

          {session && (
            <div className="card p-6 max-w-lg">
              <h3 className="font-bold text-ink mb-4">Write a Review</h3>
              <form onSubmit={submitReview} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-ink mb-2">Rating</label>
                  <div className="flex gap-2">
                    {[1,2,3,4,5].map(n => (
                      <button key={n} type="button" onClick={() => setReview(r => ({ ...r, rating: n }))}
                        className={`text-2xl transition-colors ${n <= review.rating ? "text-gold" : "text-gray-200 hover:text-gold"}`}>★</button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-ink mb-1">Comment (optional)</label>
                  <textarea value={review.comment} onChange={e => setReview(r => ({ ...r, comment: e.target.value }))} rows={3} className="input resize-none" placeholder="Share your thoughts…" />
                </div>
                <Button type="submit" loading={submittingReview}>Submit Review</Button>
              </form>
            </div>
          )}
        </section>

        {/* Related */}
        {related.length > 0 && (
          <section className="mt-16 border-t border-border pt-12">
            <h2 className="section-title mb-8">You Might Also Like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {related.map(p => <ProductCard key={p._id} product={{ ...p, id: p._id }} />)}
            </div>
          </section>
        )}
      </div>
    </>
  );
}
