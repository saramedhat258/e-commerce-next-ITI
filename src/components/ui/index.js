"use client";
import { useState } from "react";

// ── Button ────────────────────────────────────────────────────────────────────
export function Button({ children, variant = "primary", size = "md", loading, className = "", ...props }) {
  const base = "inline-flex items-center justify-center gap-2 font-semibold rounded-full transition-colors disabled:opacity-50 disabled:cursor-not-allowed";
  const variants = {
    primary: "bg-brand text-white hover:bg-brand-light",
    secondary: "border border-ink text-ink hover:bg-ink hover:text-cream",
    ghost: "text-muted hover:text-ink hover:bg-ink/5",
    danger: "bg-red-500 text-white hover:bg-red-600",
    outline: "border border-brand text-brand hover:bg-brand hover:text-white",
  };
  const sizes = { sm: "px-4 py-1.5 text-xs", md: "px-6 py-2.5 text-sm", lg: "px-8 py-3.5 text-base" };
  return (
    <button className={`${base} ${variants[variant]} ${sizes[size]} ${className}`} disabled={loading} {...props}>
      {loading && <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />}
      {children}
    </button>
  );
}

// ── Input ─────────────────────────────────────────────────────────────────────
export function Input({ label, error, className = "", ...props }) {
  return (
    <div className="space-y-1">
      {label && <label className="block text-sm font-medium text-ink">{label}</label>}
      <input className={`input ${error ? "border-red-400 focus:ring-red-400/30 focus:border-red-400" : ""} ${className}`} {...props} />
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}

// ── Select ────────────────────────────────────────────────────────────────────
export function Select({ label, error, children, className = "", ...props }) {
  return (
    <div className="space-y-1">
      {label && <label className="block text-sm font-medium text-ink">{label}</label>}
      <select className={`input appearance-none ${className}`} {...props}>{children}</select>
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}

// ── Badge ─────────────────────────────────────────────────────────────────────
const badgeColors = {
  green: "bg-green-100 text-green-700", red: "bg-red-100 text-red-600",
  yellow: "bg-yellow-100 text-yellow-700", blue: "bg-blue-100 text-blue-700",
  gray: "bg-gray-100 text-gray-600", brand: "bg-brand/10 text-brand",
};
export function Badge({ children, color = "gray", className = "" }) {
  return <span className={`badge ${badgeColors[color] || badgeColors.gray} ${className}`}>{children}</span>;
}

// ── Spinner ───────────────────────────────────────────────────────────────────
export function Spinner({ size = 8 }) {
  return <div className={`w-${size} h-${size} border-4 border-brand/20 border-t-brand rounded-full animate-spin`} />;
}

// ── Modal ─────────────────────────────────────────────────────────────────────
export function Modal({ open, onClose, title, children }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl animate-fadeIn">
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h3 className="text-lg font-bold text-ink">{title}</h3>
          <button onClick={onClose} className="text-muted hover:text-ink text-xl leading-none">✕</button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}

// ── Stars ─────────────────────────────────────────────────────────────────────
export function Stars({ rating, size = "sm" }) {
  const s = size === "sm" ? "text-sm" : "text-base";
  return (
    <div className="flex gap-0.5">
      {[1,2,3,4,5].map(i => (
        <span key={i} className={`${s} ${i <= Math.round(rating) ? "text-gold" : "text-gray-200"}`}>★</span>
      ))}
    </div>
  );
}

// ── Toast ─────────────────────────────────────────────────────────────────────
export function Toast({ message, type = "success", onClose }) {
  const colors = { success: "bg-green-600", error: "bg-red-500", info: "bg-[#0f0e0d]" };
  return (
    <div className={`fixed bottom-6 right-4 z-[9999] max-w-sm w-full ${colors[type]} text-white p-4 rounded-2xl shadow-2xl flex gap-3 items-center animate-toastIn`}>
      <span className="text-lg">{type === "success" ? "✅" : type === "error" ? "❌" : "ℹ️"}</span>
      <p className="flex-1 text-sm font-medium">{message}</p>
      <button onClick={onClose} className="text-white/70 hover:text-white">✕</button>
    </div>
  );
}
