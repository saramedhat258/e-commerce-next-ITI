"use client";
import { useEffect, useState } from "react";
import { Button, Input, Modal } from "@/components/ui";

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: "", description: "", image: "", sortOrder: "0" });

  const load = async () => {
    const res = await fetch("/api/categories");
    setCategories(await res.json());
  };
  useEffect(() => { load(); }, []);

  const openCreate = () => { setEditing(null); setForm({ name: "", description: "", image: "", sortOrder: "0" }); setShowModal(true); };
  const openEdit = (c) => { setEditing(c); setForm({ name: c.name, description: c.description || "", image: c.image || "", sortOrder: c.sortOrder?.toString() || "0" }); setShowModal(true); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const body = { ...form, sortOrder: parseInt(form.sortOrder) || 0 };
    const url = editing ? `/api/categories/${editing.id}` : "/api/categories";
    const method = editing ? "PUT" : "POST";
    await fetch(url, { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    setShowModal(false); load();
  };

  const handleDelete = async (id) => {
    if (!confirm("Soft-delete this category?")) return;
    await fetch(`/api/categories/${id}`, { method: "DELETE" }); load();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-black text-ink" style={{ fontFamily: "Georgia,serif" }}>Categories</h1>
        <Button onClick={openCreate}>+ Add Category</Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {categories.map(cat => (
          <div key={cat.id} className="card p-5 flex items-center justify-between gap-4">
            <div className="min-w-0">
              <p className="font-bold text-ink capitalize truncate">{cat.name}</p>
              <p className="text-xs text-muted truncate mt-0.5">{cat.description || "No description"}</p>
              <p className="text-xs text-muted mt-0.5">Order: {cat.sortOrder}</p>
            </div>
            <div className="flex gap-2 shrink-0">
              <button onClick={() => openEdit(cat)} className="text-xs text-blue-600 hover:underline font-medium">Edit</button>
              <button onClick={() => handleDelete(cat.id)} className="text-xs text-red-500 hover:underline font-medium">Delete</button>
            </div>
          </div>
        ))}
      </div>

      <Modal open={showModal} onClose={() => setShowModal(false)} title={editing ? "Edit Category" : "Add Category"}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input label="Name" value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} required />
          <div>
            <label className="block text-sm font-medium text-ink mb-1">Description</label>
            <textarea className="input resize-none" rows={2} value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))} />
          </div>
          <Input label="Image URL (optional)" value={form.image} onChange={e => setForm(p => ({ ...p, image: e.target.value }))} />
          <Input label="Sort Order" type="number" value={form.sortOrder} onChange={e => setForm(p => ({ ...p, sortOrder: e.target.value }))} />
          <div className="flex gap-3 pt-2">
            <Button type="submit" className="flex-1">{editing ? "Save" : "Create"}</Button>
            <Button type="button" variant="secondary" onClick={() => setShowModal(false)} className="flex-1">Cancel</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
