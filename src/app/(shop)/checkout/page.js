"use client";
import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Input, Button, Select } from "@/components/ui";
import { loadStripe } from "@stripe/stripe-js";
import { Elements, PaymentElement, useStripe, useElements } from "@stripe/react-stripe-js";

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY);

function StripeForm({ clientSecret, onSuccess }) {
  const stripe = useStripe();
  const elements = useElements();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return;
    setLoading(true); setError("");
    const { error: stripeErr } = await stripe.confirmPayment({ elements, confirmParams: { return_url: `${window.location.origin}/orders` } });
    if (stripeErr) { setError(stripeErr.message); setLoading(false); }
    else onSuccess();
  };

  return (
    <form onSubmit={submit} className="space-y-4">
      <PaymentElement />
      {error && <p className="text-sm text-red-500">{error}</p>}
      <Button type="submit" loading={loading} className="w-full">Pay Now</Button>
    </form>
  );
}

export default function CheckoutPage() {
  const { data: session } = useSession();
  const router = useRouter();
  const [cart, setCart] = useState(null);
  const [step, setStep] = useState(1); // 1: address, 2: payment
  const [method, setMethod] = useState("stripe");
  const [clientSecret, setClientSecret] = useState("");
  const [loading, setLoading] = useState(false);
  const [orderId, setOrderId] = useState(null);

  const [address, setAddress] = useState({
    fullName: session?.user?.name || "", line1: "", line2: "", city: "",
    state: "", zip: "", country: "US", phone: "",
  });
  const [guestEmail, setGuestEmail] = useState("");

  useEffect(() => {
    fetch("/api/cart").then(r => r.json()).then(setCart);
  }, []);

  const subtotal = cart?.items?.reduce((s, i) => s + (i.price || i.product?.price || 0) * i.qty, 0) || 0;
  const shipping = subtotal >= 50 ? 0 : 5.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  const handleAddressSubmit = async (e) => {
    e.preventDefault();
    if (method === "stripe") {
      setLoading(true);
      const res = await fetch("/api/payments/stripe", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: total }),
      });
      const data = await res.json();
      setClientSecret(data.clientSecret);
      setLoading(false);
    }
    setStep(2);
  };

  const placeCODOrder = async () => {
    setLoading(true);
    const items = cart.items.map(i => ({ productId: (i.product._id || i.product), qty: i.qty }));
    const res = await fetch("/api/orders", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ items, shippingAddress: address, paymentMethod: "cod", guestEmail }),
    });
    const data = await res.json();
    setLoading(false);
    if (res.ok) router.push(`/orders/${data.id || data._id}`);
  };

  const inputCls = "input";

  if (!cart) return <div className="min-h-screen flex items-center justify-center"><div className="w-8 h-8 border-4 border-brand/20 border-t-brand rounded-full animate-spin" /></div>;

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      <h1 className="section-title mb-8">Checkout</h1>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Forms */}
        <div className="flex-1">
          {step === 1 && (
            <form onSubmit={handleAddressSubmit} className="card p-6 space-y-5">
              <h2 className="font-black text-ink text-lg mb-1" style={{ fontFamily: "Georgia,serif" }}>Shipping Details</h2>

              {!session && <Input label="Email (for order confirmation)" type="email" value={guestEmail} onChange={e => setGuestEmail(e.target.value)} placeholder="you@example.com" required />}

              <Input label="Full Name" value={address.fullName} onChange={e => setAddress(p => ({ ...p, fullName: e.target.value }))} required />
              <Input label="Address Line 1" value={address.line1} onChange={e => setAddress(p => ({ ...p, line1: e.target.value }))} placeholder="Street address" required />
              <Input label="Address Line 2 (optional)" value={address.line2} onChange={e => setAddress(p => ({ ...p, line2: e.target.value }))} placeholder="Apt, suite, etc." />
              <div className="grid grid-cols-2 gap-4">
                <Input label="City" value={address.city} onChange={e => setAddress(p => ({ ...p, city: e.target.value }))} required />
                <Input label="State / Province" value={address.state} onChange={e => setAddress(p => ({ ...p, state: e.target.value }))} required />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <Input label="ZIP / Postal Code" value={address.zip} onChange={e => setAddress(p => ({ ...p, zip: e.target.value }))} required />
                <Input label="Phone" value={address.phone} onChange={e => setAddress(p => ({ ...p, phone: e.target.value }))} />
              </div>

              <div>
                <label className="block text-sm font-medium text-ink mb-3">Payment Method</label>
                <div className="grid grid-cols-3 gap-3">
                  {[{ v: "stripe", l: "💳 Card", d: "Visa, Mastercard" }, { v: "paypal", l: "🅿️ PayPal", d: "PayPal account" }, { v: "cod", l: "💵 Cash", d: "On delivery" }].map(o => (
                    <button key={o.v} type="button" onClick={() => setMethod(o.v)}
                      className={`p-3 rounded-xl border-2 text-left transition-all ${method === o.v ? "border-brand bg-brand/5" : "border-border hover:border-brand/40"}`}>
                      <p className="text-sm font-semibold">{o.l}</p>
                      <p className="text-xs text-muted mt-0.5">{o.d}</p>
                    </button>
                  ))}
                </div>
              </div>

              <Button type="submit" loading={loading} className="w-full">
                {method === "cod" ? "Place Order" : "Continue to Payment →"}
              </Button>
            </form>
          )}

          {step === 2 && method === "stripe" && clientSecret && (
            <div className="card p-6">
              <h2 className="font-black text-ink text-lg mb-5" style={{ fontFamily: "Georgia,serif" }}>Payment Details</h2>
              <Elements stripe={stripePromise} options={{ clientSecret }}>
                <StripeForm clientSecret={clientSecret} onSuccess={() => router.push("/orders")} />
              </Elements>
              <button onClick={() => setStep(1)} className="mt-4 text-sm text-muted hover:text-ink">← Edit shipping</button>
            </div>
          )}

          {step === 2 && method === "paypal" && (
            <div className="card p-6">
              <h2 className="font-black text-ink text-lg mb-5" style={{ fontFamily: "Georgia,serif" }}>Pay with PayPal</h2>
              <p className="text-sm text-muted mb-4">You&apos;ll be redirected to PayPal to complete your payment.</p>
              <Button className="w-full" onClick={placeCODOrder} loading={loading}>Continue to PayPal →</Button>
              <button onClick={() => setStep(1)} className="mt-4 text-sm text-muted hover:text-ink block">← Edit shipping</button>
            </div>
          )}

          {step === 2 && method === "cod" && (
            <div className="card p-6">
              <h2 className="font-black text-ink text-lg mb-5" style={{ fontFamily: "Georgia,serif" }}>Cash on Delivery</h2>
              <p className="text-sm text-muted mb-4">Pay when your order arrives. Confirm to place your order.</p>
              <Button className="w-full" onClick={placeCODOrder} loading={loading}>Confirm Order</Button>
              <button onClick={() => setStep(1)} className="mt-4 text-sm text-muted hover:text-ink block">← Edit shipping</button>
            </div>
          )}
        </div>

        {/* Summary */}
        <div className="w-full lg:w-72 shrink-0">
          <div className="card p-5 sticky top-24">
            <h3 className="font-black text-ink mb-4" style={{ fontFamily: "Georgia,serif" }}>Order Summary</h3>
            <div className="space-y-3 mb-4">
              {cart.items?.map(item => {
                const p = item.product;
                if (!p) return null;
                return (
                  <div key={item._id} className="flex gap-2 text-sm">
                    <span className="text-muted flex-1 truncate">{p.name} ×{item.qty}</span>
                    <span className="font-semibold shrink-0">${((item.price || p.price) * item.qty).toFixed(2)}</span>
                  </div>
                );
              })}
            </div>
            <div className="border-t border-border pt-3 space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-muted">Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
              <div className="flex justify-between"><span className="text-muted">Shipping</span><span>{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span></div>
              <div className="flex justify-between"><span className="text-muted">Tax</span><span>${tax.toFixed(2)}</span></div>
              <div className="flex justify-between font-black text-brand text-base pt-2 border-t border-border">
                <span>Total</span><span>${total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
