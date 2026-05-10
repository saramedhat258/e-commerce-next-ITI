"use client";
import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { Spinner } from "@/components/ui";

export default function VerifyEmailPage() {
  const params = useSearchParams();
  const router = useRouter();
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    const token = params.get("token");
    if (!token) { setStatus("error"); return; }
    fetch("/api/auth/verify", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token }),
    }).then(r => {
      setStatus(r.ok ? "success" : "error");
      if (r.ok) setTimeout(() => router.push("/login"), 3000);
    }).catch(() => setStatus("error"));
  }, []);

  return (
    <div className="card p-8 text-center">
      {status === "loading" && <><Spinner /><p className="text-sm text-muted mt-4">Verifying…</p></>}
      {status === "success" && (
        <>
          <div className="text-5xl mb-4">✅</div>
          <h2 className="text-xl font-black text-ink mb-2" style={{ fontFamily: "Georgia,serif" }}>Email verified!</h2>
          <p className="text-sm text-muted">Redirecting to sign in…</p>
        </>
      )}
      {status === "error" && (
        <>
          <div className="text-5xl mb-4">❌</div>
          <h2 className="text-xl font-black text-ink mb-2" style={{ fontFamily: "Georgia,serif" }}>Invalid link</h2>
          <p className="text-sm text-muted mb-4">This verification link is invalid or has expired.</p>
          <Link href="/register" className="btn-primary">Register again</Link>
        </>
      )}
    </div>
  );
}
