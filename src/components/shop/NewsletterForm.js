"use client";
import { useState } from "react";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    const res = await fetch("/api/email", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    setStatus(res.ok ? "success" : "error");
    if (res.ok) setEmail("");
  };

  return (
    <form onSubmit={submit} className="flex gap-2 max-w-sm">
      <input
        type="email" value={email} onChange={e => setEmail(e.target.value)} required
        placeholder="Your email…"
        className="flex-1 px-4 py-2.5 rounded-xl text-sm bg-white/10 border border-white/20 text-cream placeholder:text-cream/40 focus:outline-none focus:ring-2 focus:ring-brand/50 transition"
      />
      <button type="submit" disabled={status === "loading"}
        className="px-4 py-2.5 rounded-xl bg-brand text-white text-sm font-semibold hover:bg-brand-light transition-colors disabled:opacity-50">
        {status === "loading" ? "…" : "Subscribe"}
      </button>
      {status === "success" && <p className="absolute mt-12 text-xs text-green-400">Subscribed! ✓</p>}
    </form>
  );
}
