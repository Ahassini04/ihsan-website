"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Loader2, Lock } from "lucide-react";

// Only allow same-origin relative redirects to prevent open-redirect abuse.
function safeNext(next: string | null): string {
  if (!next) return "/admin";
  if (!next.startsWith("/") || next.startsWith("//")) return "/admin";
  return next;
}

export function AdminLoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const next = safeNext(searchParams.get("next"));
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (submitting) return;
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (!res.ok) {
        const json = await res.json().catch(() => ({}));
        setError(json.error ?? "Incorrect password.");
        return;
      }
      router.replace(next);
      router.refresh();
    } catch {
      setError("Network hiccup — try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-white/10 bg-ink-900/80 backdrop-blur-xl shadow-glass p-5"
    >
      <label
        htmlFor="admin-pw"
        className="block text-xs font-medium uppercase tracking-wider text-white/55 mb-2"
      >
        Password
      </label>
      <div className="relative">
        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/40 pointer-events-none" />
        <input
          id="admin-pw"
          type="password"
          autoComplete="current-password"
          autoFocus
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className="w-full rounded-xl border border-white/10 bg-white/[0.03] pl-10 pr-4 h-11 text-base sm:text-sm text-white placeholder:text-white/30 focus:border-gold-300/50 focus:outline-none focus:ring-2 focus:ring-gold-300/20 transition"
        />
      </div>
      {error && (
        <p className="mt-3 text-xs text-rose-200">{error}</p>
      )}
      <button
        type="submit"
        disabled={submitting}
        className="mt-4 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gold-gradient h-11 px-5 text-sm font-semibold text-ink-950 shadow-gold-glow hover:shadow-gold-glow-lg hover:brightness-110 transition disabled:opacity-60"
      >
        {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
        {submitting ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
