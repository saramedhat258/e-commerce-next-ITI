"use client";
import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";

export default function PushSubscribeButton() {
  const { data: session } = useSession();
  const [supported, setSupported] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if ("serviceWorker" in navigator && "PushManager" in window) {
      setSupported(true);
      navigator.serviceWorker.register("/sw.js").then(async (reg) => {
        const sub = await reg.pushManager.getSubscription();
        setSubscribed(!!sub);
      });
    }
  }, []);

  if (!supported || !session) return null;

  const toggle = async () => {
    setLoading(true);
    const reg = await navigator.serviceWorker.ready;

    if (subscribed) {
      const sub = await reg.pushManager.getSubscription();
      await sub?.unsubscribe();
      await fetch("/api/push", { method: "DELETE" });
      setSubscribed(false);
    } else {
      const sub = await reg.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY,
      });
      await fetch("/api/push", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ subscription: sub }),
      });
      setSubscribed(true);
    }
    setLoading(false);
  };

  return (
    <button
      onClick={toggle}
      disabled={loading}
      className="flex items-center gap-2 text-xs font-semibold text-muted hover:text-ink transition-colors disabled:opacity-50"
    >
      <span>{subscribed ? "🔔" : "🔕"}</span>
      <span>{loading ? "…" : subscribed ? "Notifications on" : "Enable notifications"}</span>
    </button>
  );
}
