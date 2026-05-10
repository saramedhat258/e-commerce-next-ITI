"use client";
import { useEffect, useState } from "react";
import { Button, Input, Badge, Modal, Select } from "@/components/ui";

export default function AdminProductsPage() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name:"", description:"", price:"", comparePrice:"", brand:"", category:"", stock:"", thumbnail:"", isFeatured:false, sku:"" });

  const load = async () => {
    const [pRes, cRes] = await Promise.all([fetch("/api/products?limit=48"), fetch("/api/categories")]);
    const [pData, cData] = await Promise.all([pRes.json(), cRes.json()]);
    setProducts(pData.products || []); setCategories(cData || []); setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const openCreate = () => { setEditing(null); setForm({ name:"", description:"", price:"", comparePrice:"", brand:"", category:"", stock:"", thumbnail:"", isFeatured:false, sku:"" }); setShowModal(true); };
  const openEdit = (p) => { setEditing(p); setForm({ name:p.name, description:p.description||"", price:p.price?.toString()||"", comparePrice:p.comparePrice?.toString()||"", brand:p.brand||"", category:p.category?.id||p.category?._id||"", stock:p.stock?.toString()||"", thumbnail:p.thumbnail||"", isFeatured:p.isFeatured||false, sku:p.sku||"" }); setShowModal(true); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const body = { ...form, price: parseFloat(form.price)||0, comparePrice: parseFloat(form.comparePrice)||0, stock: parseInt(form.stock)||0 };
    const url = editing ? `/api/products/${editing.id}` : "/api/products";
    const method = editing ? "PUT" : "POST";
    await fetch(url, { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    setShowModal(false); load();
  };

  const handleDelete = async (id) => {
    if (!confirm("Soft-delete this product?")) return;
    await fetch(`/api/products/${id}`, { method: "DELETE" }); load();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-black text-ink" style={{ fontFamily: "Georgia,serif" }}>Products</h1>
        <Button onClick={openCreate}>+ Add Product</Button>
      </div>

      <div className="card overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-cream border-b border-border">
            <tr>{["Product","Category","Price","Stock","Status",""].map(h => <th key={h} className="text-left px-4 py-3 text-xs font-bold uppercase text-muted tracking-wider">{h}</th>)}</tr>
          </thead>
          <tbody className="divide-y divide-border">
            {loading ? <tr><td colSpan={6} className="text-center py-10 text-muted">Loading…</td></tr>
              : products.map(p => (
                <tr key={p.id} className="hover:bg-cream/50 transition-colors">
                  <td className="px-4 py-3 font-medium text-ink max-w-xs truncate">{p.name}</td>
                  <td className="px-4 py-3 text-muted capitalize">{p.category?.name || "—"}</td>
                  <td className="px-4 py-3 font-bold text-brand">${p.price?.toFixed(2)}</td>
                  <td className="px-4 py-3">
                    <span className={`font-semibold ${p.stock === 0 ? "text-red-500" : p.stock < 5 ? "text-amber-600" : "text-green-600"}`}>{p.stock}</span>
                  </td>
                  <td className="px-4 py-3"><Badge color={p.isFeatured ? "brand" : "gray"}>{p.isFeatured ? "Featured" : "Normal"}</Badge></td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <button onClick={() => openEdit(p)} className="text-xs text-blue-600 hover:underline font-medium">Edit</button>
                      <button onClick={() => handleDelete(p.id)} className="text-xs text-red-500 hover:underline font-medium">Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>

      <Modal open={showModal} onClose={() => setShowModal(false)} title={editing ? "Edit Product" : "Add Product"}>
        <form onSubmit={handleSubmit} className="space-y-4 max-h-[60vh] overflow-y-auto pr-1">
          <Input label="Product Name" value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} required />
          <div><label className="block text-sm font-medium text-ink mb-1">Description</label><textarea className="input resize-none" rows={3} value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))} required /></div>
          <div className="grid grid-cols-2 gap-3">
            <Input label="Price ($)" type="number" step="0.01" value={form.price} onChange={e => setForm(p => ({ ...p, price: e.target.value }))} required />
            <Input label="Compare Price ($)" type="number" step="0.01" value={form.comparePrice} onChange={e => setForm(p => ({ ...p, comparePrice: e.target.value }))} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Input label="Brand" value={form.brand} onChange={e => setForm(p => ({ ...p, brand: e.target.value }))} />
            <Select label="Category" value={form.category} onChange={e => setForm(p => ({ ...p, category: e.target.value }))} required>
              <option value="">Select category…</option>
              {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </Select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Input label="Stock" type="number" value={form.stock} onChange={e => setForm(p => ({ ...p, stock: e.target.value }))} required />
            <Input label="SKU" value={form.sku} onChange={e => setForm(p => ({ ...p, sku: e.target.value }))} />
          </div>
          <Input label="Thumbnail URL" value={form.thumbnail} onChange={e => setForm(p => ({ ...p, thumbnail: e.target.value }))} />
          <label className="flex items-center gap-2 text-sm cursor-pointer">
            <input type="checkbox" checked={form.isFeatured} onChange={e => setForm(p => ({ ...p, isFeatured: e.target.checked }))} className="rounded" />
            Featured product
          </label>
          <div className="flex gap-3 pt-2">
            <Button type="submit" className="flex-1">{editing ? "Save Changes" : "Create Product"}</Button>
            <Button type="button" variant="secondary" onClick={() => setShowModal(false)} className="flex-1">Cancel</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
