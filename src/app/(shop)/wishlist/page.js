"use client";
import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { Spinner } from "@/components/ui";
import ProductCard from "@/components/shop/ProductCard";

export default function WishlistPage() {
  const { data: session, status } = useSession();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === "unauthenticated") return;
    fetch("/api/wishlist").then(r => r.json()).then(d => { setProducts(d.products || []); setLoading(false); });
  }, [status]);

  if (status === "unauthenticated") return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-6">
      <p className="text-5xl mb-4">♡</p>
      <h2 className="text-xl font-bold text-ink mb-2">Sign in to view your wishlist</h2>
      <Link href="/login" className="btn-primary mt-4">Sign In</Link>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <h1 className="section-title mb-8">My Wishlist</h1>
      {loading ? <div className="flex justify-center mt-20"><Spinner size={10} /></div>
        : products.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-5xl mb-4">♡</p>
            <h2 className="text-xl font-bold text-ink mb-2">Your wishlist is empty</h2>
            <p className="text-muted mb-6">Browse products and tap the heart to save them.</p>
            <Link href="/products" className="btn-primary">Browse Products</Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map(p => <ProductCard key={p._id} product={{ ...p, id: p._id, inWishlist: true }} />)}
          </div>
        )}
    </div>
  );
}
