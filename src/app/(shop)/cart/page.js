"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { Spinner, Button } from "@/components/ui";

export default function CartPage() {
  const { data: session } = useSession();
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchCart = async () => {
    const res = await fetch("/api/cart");
    setCart(await res.json());
    setLoading(false);
  };

  useEffect(() => { fetchCart(); }, []);

  const updateQty = async (productId, qty) => {
    if (qty <= 0) await fetch(`/api/cart/${productId}`, { method: "DELETE" });
    else await fetch(`/api/cart/${productId}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ qty }) });
    fetchCart();
  };

  if (loading) return <div className="min-h-[60vh] flex items-center justify-center"><Spinner size={10} /></div>;

  const items = cart?.items || [];
  const subtotal = items.reduce((s, i) => s + (i.price || i.product?.price || 0) * i.qty, 0);
  const shipping = subtotal >= 50 ? 0 : 5.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <h1 className="section-title mb-8">Shopping Cart</h1>

      {items.length === 0 ? (
        <div className="text-center py-24">
          <p className="text-6xl mb-4">🛒</p>
          <h2 className="text-xl font-bold text-ink mb-2">Your cart is empty</h2>
          <p className="text-muted mb-6">Add some products to get started.</p>
          <Link href="/products" className="btn-primary">Browse Products</Link>
        </div>
      ) : (
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Items */}
          <div className="flex-1 space-y-4">
            {items.map((item) => {
              const p = item.product;
              if (!p) return null;
              const price = item.price || p.price || 0;
              return (
                <div key={item._id} className="card p-5 flex gap-4">
                  <Link href={`/products/${p.slug}`} className="relative w-24 h-24 rounded-xl overflow-hidden bg-gray-50 shrink-0">
                    <Image src={p.thumbnail || ""} alt={p.name} fill sizes="96px" className="object-cover" />
                  </Link>
                  <div className="flex-1 min-w-0">
                    <Link href={`/products/${p.slug}`} className="font-semibold text-ink hover:text-brand transition-colors line-clamp-2">{p.name}</Link>
                    <p className="text-brand font-black text-lg mt-1">${price.toFixed(2)}</p>
                    <div className="flex items-center gap-3 mt-2">
                      <div className="flex items-center gap-2 border border-border rounded-xl p-0.5">
                        <button onClick={() => updateQty(p._id, item.qty - 1)} className="w-7 h-7 flex items-center justify-center hover:bg-cream rounded-lg transition-colors font-bold text-sm">−</button>
                        <span className="w-6 text-center text-sm font-bold">{item.qty}</span>
                        <button onClick={() => updateQty(p._id, item.qty + 1)} className="w-7 h-7 flex items-center justify-center hover:bg-cream rounded-lg transition-colors font-bold text-sm">+</button>
                      </div>
                      <button onClick={() => updateQty(p._id, 0)} className="text-xs text-red-400 hover:text-red-600">Remove</button>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="font-bold text-ink">${(price * item.qty).toFixed(2)}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Summary */}
          <div className="w-full lg:w-80 shrink-0">
            <div className="card p-6 sticky top-24">
              <h2 className="font-black text-ink text-lg mb-5" style={{ fontFamily: "Georgia,serif" }}>Order Summary</h2>
              <div className="space-y-3 text-sm mb-5">
                <div className="flex justify-between"><span className="text-muted">Subtotal</span><span className="font-semibold">${subtotal.toFixed(2)}</span></div>
                <div className="flex justify-between"><span className="text-muted">Shipping</span><span className={shipping === 0 ? "text-green-600 font-semibold" : "font-semibold"}>{shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}</span></div>
                <div className="flex justify-between"><span className="text-muted">Tax (8%)</span><span className="font-semibold">${tax.toFixed(2)}</span></div>
                <div className="flex justify-between text-base font-black text-ink border-t border-border pt-3">
                  <span>Total</span><span className="text-brand">${total.toFixed(2)}</span>
                </div>
              </div>
              {shipping > 0 && <p className="text-xs text-muted mb-4">Add ${(50 - subtotal).toFixed(2)} more for free shipping</p>}
              <Link href="/checkout" className="block w-full text-center py-3 rounded-full bg-brand text-white font-semibold text-sm hover:bg-brand-light transition-colors">Proceed to Checkout →</Link>
              <Link href="/products" className="block w-full text-center text-xs text-muted hover:text-ink mt-3 transition-colors">Continue Shopping</Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
