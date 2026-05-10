"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Spinner } from "@/components/ui";

export default function CartDrawer({ open, onClose }) {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchCart = async () => {
    const res = await fetch("/api/cart");
    const data = await res.json();
    setCart(data);
  };

  useEffect(() => { if (open) fetchCart(); }, [open]);

  const updateQty = async (productId, qty) => {
    if (qty <= 0) {
      await fetch(`/api/cart/${productId}`, { method: "DELETE" });
    } else {
      await fetch(`/api/cart/${productId}`, {
        method: "PUT", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ qty }),
      });
    }
    fetchCart();
  };

  const subtotal = cart?.items?.reduce((s, i) => s + (i.price || i.product?.price || 0) * i.qty, 0) || 0;

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="relative w-full max-w-sm bg-white h-full flex flex-col shadow-2xl animate-slideIn">
        <div className="flex items-center justify-between p-5 border-b border-border">
          <h2 className="text-xl font-black text-ink" style={{ fontFamily: "Georgia,serif" }}>Your Cart</h2>
          <button onClick={onClose} className="text-muted hover:text-ink text-xl">✕</button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {!cart ? <div className="flex justify-center mt-10"><Spinner /></div>
            : cart.items?.length === 0 ? (
              <div className="text-center mt-20">
                <p className="text-4xl mb-3">🛒</p>
                <p className="text-muted text-sm">Your cart is empty</p>
                <Link href="/products" onClick={onClose} className="inline-block mt-4 text-sm text-brand hover:underline">Browse products →</Link>
              </div>
            ) : (
              cart.items.map((item) => {
                const p = item.product;
                if (!p) return null;
                return (
                  <div key={item._id} className="flex gap-3 items-start">
                    <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-gray-50 shrink-0">
                      <Image src={p.thumbnail || ""} alt={p.name} fill sizes="64px" className="object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-ink truncate">{p.name}</p>
                      <p className="text-sm font-black text-brand">${(p.price || item.price || 0).toFixed(2)}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <button onClick={() => updateQty(p._id, item.qty - 1)} className="w-6 h-6 rounded-full border border-border text-sm hover:bg-ink hover:text-cream hover:border-ink transition-colors">−</button>
                        <span className="text-sm font-semibold w-5 text-center">{item.qty}</span>
                        <button onClick={() => updateQty(p._id, item.qty + 1)} className="w-6 h-6 rounded-full border border-border text-sm hover:bg-ink hover:text-cream hover:border-ink transition-colors">+</button>
                      </div>
                    </div>
                    <button onClick={() => updateQty(p._id, 0)} className="text-red-400 hover:text-red-600 text-sm mt-1">✕</button>
                  </div>
                );
              })
            )}
        </div>

        {cart?.items?.length > 0 && (
          <div className="p-5 border-t border-border space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-muted">Subtotal</span>
              <span className="font-bold text-ink">${subtotal.toFixed(2)}</span>
            </div>
            <p className="text-xs text-muted">{subtotal >= 50 ? "🚚 Free shipping!" : `Add $${(50 - subtotal).toFixed(2)} more for free shipping`}</p>
            <Link href="/checkout" onClick={onClose}
              className="block w-full text-center py-3 rounded-full bg-brand text-white font-semibold text-sm hover:bg-brand-light transition-colors">
              Checkout →
            </Link>
            <Link href="/cart" onClick={onClose} className="block w-full text-center text-xs text-muted hover:text-ink transition-colors">View full cart</Link>
          </div>
        )}
      </div>
    </div>
  );
}
