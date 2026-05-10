"use client";
import { useEffect, useState } from "react";
import { Badge, Button, Modal, Select } from "@/components/ui";
import Image from "next/image";

export default function AdminUsersPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);
  const [saving, setSaving] = useState(false);
  const [roleUpdate, setRoleUpdate] = useState("");

  const load = async () => {
    setLoading(true);
    const res = await fetch("/api/users");
    setUsers(await res.json());
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const openEdit = (user) => {
    setSelected(user);
    setRoleUpdate(user.role);
  };

  const toggleActive = async (user) => {
    if (!confirm(`${user.isActive ? "Suspend" : "Activate"} ${user.name}?`)) return;
    await fetch(`/api/users/${user.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isActive: !user.isActive }),
    });
    load();
  };

  const handleRoleUpdate = async (e) => {
    e.preventDefault();
    setSaving(true);
    await fetch(`/api/users/${selected.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ role: roleUpdate }),
    });
    setSaving(false);
    setSelected(null);
    load();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-black text-ink" style={{ fontFamily: "Georgia,serif" }}>
          Users
        </h1>
        <p className="text-sm text-muted">{users.length} total</p>
      </div>

      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-cream border-b border-border">
            <tr>
              {["User", "Email", "Role", "Verified", "Status", "Joined", ""].map(h => (
                <th key={h} className="text-left px-4 py-3 text-xs font-bold uppercase text-muted tracking-wider whitespace-nowrap">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {loading ? (
              <tr><td colSpan={7} className="text-center py-12 text-muted">Loading…</td></tr>
            ) : users.length === 0 ? (
              <tr><td colSpan={7} className="text-center py-12 text-muted">No users found.</td></tr>
            ) : users.map(user => (
              <tr key={user.id} className="hover:bg-cream/40 transition-colors">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    {user.avatar
                      ? <Image src={user.avatar} alt={user.name} width={32} height={32} className="rounded-full shrink-0" />
                      : <div className="w-8 h-8 rounded-full bg-brand/10 flex items-center justify-center text-xs font-bold text-brand shrink-0">{user.name?.[0]}</div>
                    }
                    <span className="font-medium text-ink whitespace-nowrap">{user.name}</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-muted max-w-[180px] truncate">{user.email}</td>
                <td className="px-4 py-3">
                  <Badge color={user.role === "admin" ? "brand" : "gray"} className="capitalize">{user.role}</Badge>
                </td>
                <td className="px-4 py-3">
                  <Badge color={user.isVerified ? "green" : "yellow"}>{user.isVerified ? "Verified" : "Pending"}</Badge>
                </td>
                <td className="px-4 py-3">
                  <Badge color={user.isActive ? "green" : "red"}>{user.isActive ? "Active" : "Suspended"}</Badge>
                </td>
                <td className="px-4 py-3 text-muted whitespace-nowrap">
                  {new Date(user.createdAt).toLocaleDateString()}
                </td>
                <td className="px-4 py-3">
                  <div className="flex gap-3">
                    <button onClick={() => openEdit(user)} className="text-xs text-blue-600 hover:underline font-medium">Role</button>
                    <button
                      onClick={() => toggleActive(user)}
                      className={`text-xs font-medium hover:underline ${user.isActive ? "text-red-500" : "text-green-600"}`}
                    >
                      {user.isActive ? "Suspend" : "Activate"}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Role Update Modal */}
      <Modal open={!!selected} onClose={() => setSelected(null)} title={`Edit Role — ${selected?.name}`}>
        <form onSubmit={handleRoleUpdate} className="space-y-4">
          <p className="text-sm text-muted">{selected?.email}</p>
          <div>
            <label className="block text-sm font-medium text-ink mb-1">Role</label>
            <select
              value={roleUpdate}
              onChange={e => setRoleUpdate(e.target.value)}
              className="input"
            >
              <option value="customer">Customer</option>
              <option value="admin">Admin</option>
            </select>
          </div>
          <div className="flex gap-3 pt-2">
            <Button type="submit" loading={saving} className="flex-1">Save</Button>
            <Button type="button" variant="secondary" onClick={() => setSelected(null)} className="flex-1">Cancel</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
