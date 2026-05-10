"use client";
import { useEffect, useState } from "react";
import { Badge, Button, Modal, Select, Input } from "@/components/ui";

const STATUS_OPTIONS = ["pending","confirmed","processing","shipped","delivered","cancelled"];
const statusColor = { pending:"yellow", confirmed:"blue", processing:"blue", shipped:"brand", delivered:"green", cancelled:"red" };

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState("");
  const [selected, setSelected] = useState(null);
  const [updateForm, setUpdateForm] = useState({ status:"", trackingNumber:"", note:"" });
  const [saving, setSaving] = useState(false);

  const load = async () => {
    setLoading(true);
    const sp = filterStatus ? `?status=${filterStatus}` : "";
    const res = await fetch(`/api/orders${sp}`);
    setOrders(await res.json());
    setLoading(false);
  };

  useEffect(() => { load(); }, [filterStatus]);

  const openUpdate = (order) => {
    setSelected(order);
    setUpdateForm({ status: order.status, trackingNumber: order.trackingNumber || "", note: "" });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    setSaving(true);
    await fetch(`/api/orders/${selected.id || selected._id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updateForm),
    });
    setSaving(false);
    setSelected(null);
    load();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <h1 className="text-2xl font-black text-ink" style={{ fontFamily: "Georgia,serif" }}>Orders</h1>
        <select
          value={filterStatus}
          onChange={e => setFilterStatus(e.target.value)}
          className="input w-auto text-sm py-2"
        >
          <option value="">All Statuses</option>
          {STATUS_OPTIONS.map(s => <option key={s} value={s} className="capitalize">{s}</option>)}
        </select>
      </div>

      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-cream border-b border-border">
            <tr>
              {["Order","Customer","Total","Payment","Status","Date",""].map(h => (
                <th key={h} className="text-left px-4 py-3 text-xs font-bold uppercase text-muted tracking-wider whitespace-nowrap">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {loading ? (
              <tr><td colSpan={7} className="text-center py-12 text-muted">Loading…</td></tr>
            ) : orders.length === 0 ? (
              <tr><td colSpan={7} className="text-center py-12 text-muted">No orders found.</td></tr>
            ) : orders.map(order => (
              <tr key={order.id || order._id} className="hover:bg-cream/40 transition-colors">
                <td className="px-4 py-3 font-bold text-ink">{order.orderNumber}</td>
                <td className="px-4 py-3 text-muted max-w-[140px] truncate">
                  {order.user?.name || order.guestEmail || "Guest"}
                </td>
                <td className="px-4 py-3 font-bold text-brand">${order.total?.toFixed(2)}</td>
                <td className="px-4 py-3">
                  <Badge color={order.paymentStatus === "paid" ? "green" : order.paymentStatus === "failed" ? "red" : "yellow"}>
                    {order.paymentStatus}
                  </Badge>
                </td>
                <td className="px-4 py-3">
                  <Badge color={statusColor[order.status] || "gray"} className="capitalize">{order.status}</Badge>
                </td>
                <td className="px-4 py-3 text-muted whitespace-nowrap">
                  {new Date(order.createdAt).toLocaleDateString()}
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => openUpdate(order)} className="text-xs text-brand hover:underline font-semibold">Update</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Update Status Modal */}
      <Modal open={!!selected} onClose={() => setSelected(null)} title={`Update Order ${selected?.orderNumber}`}>
        <form onSubmit={handleUpdate} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-ink mb-1">New Status</label>
            <select
              value={updateForm.status}
              onChange={e => setUpdateForm(p => ({ ...p, status: e.target.value }))}
              className="input capitalize"
              required
            >
              {STATUS_OPTIONS.map(s => (
                <option key={s} value={s} className="capitalize">{s}</option>
              ))}
            </select>
          </div>
          <Input
            label="Tracking Number (optional)"
            value={updateForm.trackingNumber}
            onChange={e => setUpdateForm(p => ({ ...p, trackingNumber: e.target.value }))}
            placeholder="e.g. 1Z999AA10123456784"
          />
          <div>
            <label className="block text-sm font-medium text-ink mb-1">Internal Note (optional)</label>
            <textarea
              className="input resize-none"
              rows={2}
              value={updateForm.note}
              onChange={e => setUpdateForm(p => ({ ...p, note: e.target.value }))}
              placeholder="e.g. Handed to DHL"
            />
          </div>
          <div className="flex gap-3 pt-2">
            <Button type="submit" loading={saving} className="flex-1">Save Update</Button>
            <Button type="button" variant="secondary" onClick={() => setSelected(null)} className="flex-1">Cancel</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
