import { getServerSession } from "next-auth/next";
import { authOptions } from "./auth";
import { NextResponse } from "next/server";
import crypto from "crypto";

// ── Auth helpers ──────────────────────────────────────────────────────────────
export async function getSession() {
  return getServerSession(authOptions);
}

export async function requireAuth() {
  const session = await getSession();
  if (!session) return { error: NextResponse.json({ error: "Unauthorized" }, { status: 401 }), session: null };
  return { error: null, session };
}

export async function requireAdmin() {
  const session = await getSession();
  if (!session) return { error: NextResponse.json({ error: "Unauthorized" }, { status: 401 }), session: null };
  if (session.user.role !== "admin") return { error: NextResponse.json({ error: "Forbidden" }, { status: 403 }), session: null };
  return { error: null, session };
}

// ── Token helpers ─────────────────────────────────────────────────────────────
export function generateToken() {
  return crypto.randomBytes(32).toString("hex");
}

// ── Slug helper ───────────────────────────────────────────────────────────────
export function slugify(text) {
  return text.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

// ── Pagination ────────────────────────────────────────────────────────────────
export function getPaginationParams(searchParams) {
  const page = Math.max(1, parseInt(searchParams.get("page") || "1"));
  const limit = Math.min(48, Math.max(1, parseInt(searchParams.get("limit") || "12")));
  const skip = (page - 1) * limit;
  return { page, limit, skip };
}

// ── API response helpers ──────────────────────────────────────────────────────
export const ok = (data, status = 200) => NextResponse.json(data, { status });
export const err = (message, status = 400) => NextResponse.json({ error: message }, { status });

// ── Lean JSON ─────────────────────────────────────────────────────────────────
export function toJSON(doc) {
  if (!doc) return null;
  if (Array.isArray(doc)) return doc.map(toJSON);
  const obj = doc.toObject ? doc.toObject({ virtuals: true }) : doc;
  if (obj._id) { obj.id = obj._id.toString(); delete obj._id; }
  delete obj.__v;
  return JSON.parse(JSON.stringify(obj)); // ensure serialisable
}
