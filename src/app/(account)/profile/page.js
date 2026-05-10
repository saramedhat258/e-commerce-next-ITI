"use client";
import { useSession } from "next-auth/react";
import { useState } from "react";
import { Input, Button, Toast } from "@/components/ui";
import { useToast } from "@/hooks/useToast";

export default function ProfilePage() {
  const { data: session, update } = useSession();
  const [form, setForm] = useState({ name: session?.user?.name || "", phone: "" });
  const [loading, setLoading] = useState(false);
  const { toast, show, hide } = useToast();

  const handleSubmit = async (e) => {
    e.preventDefault(); setLoading(true);
    const res = await fetch(`/api/users/${session.user.id}`, {
      method: "PATCH", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: form.name, phone: form.phone }),
    });
    setLoading(false);
    if (res.ok) { await update({ name: form.name }); show("Profile updated!"); }
    else show("Failed to update profile", "error");
  };

  return (
    <>
      {toast && <Toast message={toast.message} type={toast.type} onClose={hide} />}
      <div className="space-y-6">
        <h1 className="section-title">My Profile</h1>
        <div className="card p-6 max-w-lg">
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input label="Full Name" value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} required />
            <div>
              <label className="block text-sm font-medium text-ink mb-1">Email</label>
              <input className="input bg-cream cursor-not-allowed" value={session?.user?.email || ""} readOnly disabled />
              <p className="text-xs text-muted mt-1">Email cannot be changed</p>
            </div>
            <Input label="Phone (optional)" value={form.phone} onChange={e => setForm(p => ({ ...p, phone: e.target.value }))} placeholder="+1 555 000 0000" />
            <Button type="submit" loading={loading}>Save Changes</Button>
          </form>
        </div>
      </div>
    </>
  );
}
