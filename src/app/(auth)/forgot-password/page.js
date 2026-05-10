"use client";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Input, Button } from "@/components/ui";

function ForgotForm() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const submit = async (e) => {
    e.preventDefault(); setLoading(true);
    await fetch("/api/auth/forgot-password", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email }) });
    setLoading(false); setSent(true);
  };

  if (sent) return (
    <div className="text-center">
      <div className="text-5xl mb-4">📧</div>
      <h2 className="text-lg font-black text-ink mb-2">Check your email</h2>
      <p className="text-sm text-muted">If that email exists, we sent a reset link.</p>
    </div>
  );

  return (
    <form onSubmit={submit} className="space-y-4">
      <Input label="Email address" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" required />
      <Button type="submit" loading={loading} className="w-full">Send Reset Link</Button>
    </form>
  );
}

function ResetForm({ token }) {
  const [form, setForm] = useState({ password: "", confirm: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirm) return setError("Passwords don't match");
    setLoading(true); setError("");
    const res = await fetch("/api/auth/reset-password", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ token, password: form.password }) });
    const data = await res.json();
    setLoading(false);
    if (!res.ok) return setError(data.error);
    setDone(true);
  };

  if (done) return (
    <div className="text-center">
      <div className="text-5xl mb-4">🔐</div>
      <h2 className="text-lg font-black text-ink mb-2">Password updated!</h2>
      <Link href="/login" className="btn-primary mt-4 inline-block">Sign In</Link>
    </div>
  );

  return (
    <form onSubmit={submit} className="space-y-4">
      {error && <div className="px-4 py-3 rounded-xl bg-red-50 border border-red-200 text-red-600 text-sm">⚠️ {error}</div>}
      <Input label="New Password" type="password" value={form.password} onChange={e => setForm(p => ({ ...p, password: e.target.value }))} placeholder="Min. 8 characters" required />
      <Input label="Confirm Password" type="password" value={form.confirm} onChange={e => setForm(p => ({ ...p, confirm: e.target.value }))} placeholder="Repeat password" required />
      <Button type="submit" loading={loading} className="w-full">Reset Password</Button>
    </form>
  );
}

export default function ForgotPasswordPage() {
  const params = useSearchParams();
  const token = params.get("token");

  return (
    <div className="card p-8">
      <h1 className="text-2xl font-black text-ink mb-1" style={{ fontFamily: "Georgia,serif" }}>{token ? "Set new password" : "Reset password"}</h1>
      <p className="text-sm text-muted mb-8">{token ? "Enter your new password below." : "Enter your email and we'll send a reset link."}</p>
      {token ? <ResetForm token={token} /> : <ForgotForm />}
      <p className="text-center text-sm text-muted mt-6">
        <Link href="/login" className="text-brand hover:underline">← Back to Sign In</Link>
      </p>
    </div>
  );
}
