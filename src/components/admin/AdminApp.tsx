"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { LogOut, Search, X } from "lucide-react";
import { cn } from "@/lib/cn";
import {
  LABELS,
  STATUS_META,
  type FeatureLabel,
  type FeatureRequest,
  type FeatureStatus,
  type SortMode,
} from "@/lib/feature-requests";
import { AdminFeatureRow } from "./AdminFeatureRow";

const ALL_STATUSES: FeatureStatus[] = [
  "considering",
  "in-progress",
  "completed",
  "declined",
];

export function AdminApp({
  initialItems,
}: {
  readonly initialItems: readonly FeatureRequest[];
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const highlightId = searchParams.get("highlight");

  const [items, setItems] = useState<FeatureRequest[]>([...initialItems]);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortMode>("new");
  const [statusFilter, setStatusFilter] = useState<Set<FeatureStatus>>(new Set());
  const [labelFilter, setLabelFilter] = useState<Set<FeatureLabel>>(new Set());
  const rowRefs = useRef<Record<string, HTMLDivElement | null>>({});

  useEffect(() => {
    if (!highlightId) return;
    const el = rowRefs.current[highlightId];
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [highlightId, items]);

  const stats = useMemo(() => {
    const acc: Record<FeatureStatus, number> = {
      considering: 0,
      "in-progress": 0,
      completed: 0,
      declined: 0,
    };
    for (const i of items) acc[i.status]++;
    return acc;
  }, [items]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let base = items;
    if (statusFilter.size > 0) base = base.filter((i) => statusFilter.has(i.status));
    if (labelFilter.size > 0) base = base.filter((i) => labelFilter.has(i.label));
    if (q) {
      base = base.filter(
        (i) =>
          i.title.toLowerCase().includes(q) ||
          i.body.toLowerCase().includes(q) ||
          i.username.toLowerCase().includes(q)
      );
    }
    const sorted = [...base];
    if (sort === "top") {
      sorted.sort((a, b) => b.votes - a.votes || a.createdAt.localeCompare(b.createdAt));
    } else {
      sorted.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    }
    return sorted;
  }, [items, statusFilter, labelFilter, query, sort]);

  function toggleStatus(s: FeatureStatus) {
    setStatusFilter((prev) => {
      const next = new Set(prev);
      if (next.has(s)) next.delete(s);
      else next.add(s);
      return next;
    });
  }
  function toggleLabel(l: FeatureLabel) {
    setLabelFilter((prev) => {
      const next = new Set(prev);
      if (next.has(l)) next.delete(l);
      else next.add(l);
      return next;
    });
  }

  function handleUpdated(item: FeatureRequest) {
    setItems((prev) => prev.map((i) => (i.id === item.id ? item : i)));
  }
  function handleDeleted(id: string) {
    setItems((prev) => prev.filter((i) => i.id !== id));
  }

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.replace("/admin/ihsan-path-login");
    router.refresh();
  }

  return (
    <main className="relative pt-20 pb-24 min-h-screen">
      <div className="mx-auto max-w-5xl px-6">
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-3 mb-6">
          <div>
            <p className="text-[11px] uppercase tracking-wider text-gold-200/80">
              Admin console
            </p>
            <h1 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
              Manage{" "}
              <span className="bg-gold-gradient bg-clip-text text-transparent">
                feature requests
              </span>
            </h1>
          </div>
          <button
            type="button"
            onClick={logout}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.03] h-9 px-3 text-xs text-white/75 hover:text-white hover:border-rose-300/40 transition"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign out
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-6">
          {ALL_STATUSES.map((s) => {
            const meta = STATUS_META[s];
            return (
              <div
                key={s}
                className={cn(
                  "rounded-2xl border backdrop-blur-xl p-3",
                  meta.tone
                )}
              >
                <div className="flex items-center gap-2">
                  <span className={cn("h-2 w-2 rounded-full", meta.dot)} />
                  <p className="text-[11px] uppercase tracking-wider text-white/55">
                    {meta.name}
                  </p>
                </div>
                <p className="mt-1 text-2xl font-semibold text-white">{stats[s]}</p>
              </div>
            );
          })}
        </div>

        {/* Toolbar */}
        <div className="rounded-2xl border border-white/[0.08] bg-ink-900/75 backdrop-blur-xl shadow-glass mb-6">
          <div className="flex items-center gap-2 px-3 py-2.5">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/45 pointer-events-none" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search title, body, or author…"
                className="w-full rounded-xl border border-white/10 bg-white/[0.03] pl-10 pr-9 h-10 text-sm text-white placeholder:text-white/35 focus:border-gold-300/50 focus:outline-none focus:ring-2 focus:ring-gold-300/20 transition"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute right-2 top-1/2 -translate-y-1/2 h-6 w-6 inline-flex items-center justify-center rounded-full text-white/45 hover:text-white hover:bg-white/10 transition"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
            <div className="inline-flex rounded-lg border border-white/10 bg-white/[0.03] p-0.5">
              <button
                type="button"
                onClick={() => setSort("new")}
                className={cn(
                  "rounded-md px-2.5 h-8 text-xs font-medium transition-all",
                  sort === "new" ? "bg-white/[0.08] text-white" : "text-white/55 hover:text-white"
                )}
              >
                New
              </button>
              <button
                type="button"
                onClick={() => setSort("top")}
                className={cn(
                  "rounded-md px-2.5 h-8 text-xs font-medium transition-all",
                  sort === "top" ? "bg-white/[0.08] text-white" : "text-white/55 hover:text-white"
                )}
              >
                Top
              </button>
            </div>
          </div>
          <div className="h-px bg-white/[0.06]" />
          {/* Status row */}
          <div className="flex flex-wrap items-center gap-1.5 px-3 py-2.5">
            <span className="text-[11px] uppercase tracking-wider text-white/40 mr-1 w-12 shrink-0">
              Status
            </span>
            {ALL_STATUSES.map((s) => {
              const meta = STATUS_META[s];
              const active = statusFilter.has(s);
              return (
                <button
                  key={s}
                  type="button"
                  onClick={() => toggleStatus(s)}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full border px-2.5 h-7 text-[11px] font-medium transition-all",
                    active
                      ? "border-gold-300/50 bg-gold-300/10 text-gold-100"
                      : "border-white/10 bg-white/[0.03] text-white/65 hover:text-white hover:border-white/20"
                  )}
                >
                  <span className={cn("h-1.5 w-1.5 rounded-full", meta.dot)} />
                  {meta.name}
                </button>
              );
            })}
            {statusFilter.size > 0 && (
              <button
                type="button"
                onClick={() => setStatusFilter(new Set())}
                className="ml-auto inline-flex items-center gap-1 text-[11px] text-white/55 hover:text-white transition"
              >
                <X className="h-3 w-3" /> Clear
              </button>
            )}
          </div>

          <div className="h-px bg-white/[0.06]" />
          {/* Label row */}
          <div className="flex flex-wrap items-center gap-1.5 px-3 py-2.5">
            <span className="text-[11px] uppercase tracking-wider text-white/40 mr-1 w-12 shrink-0">
              Label
            </span>
            {LABELS.map((l) => {
              const active = labelFilter.has(l.value);
              return (
                <button
                  key={l.value}
                  type="button"
                  onClick={() => toggleLabel(l.value)}
                  className={cn(
                    "rounded-full border px-2.5 h-7 text-[11px] uppercase tracking-wide font-medium transition-all",
                    active
                      ? "border-gold-300/50 bg-gold-300/10 text-gold-100"
                      : "border-white/10 bg-white/[0.03] text-white/60 hover:text-white hover:border-white/20"
                  )}
                >
                  {l.name}
                </button>
              );
            })}
            {labelFilter.size > 0 && (
              <button
                type="button"
                onClick={() => setLabelFilter(new Set())}
                className="ml-auto inline-flex items-center gap-1 text-[11px] text-white/55 hover:text-white transition"
              >
                <X className="h-3 w-3" /> Clear
              </button>
            )}
          </div>
        </div>

        {/* Rows */}
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-12 text-center text-sm text-white/55">
            Nothing matches.
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map((item) => (
              <div
                key={item.id}
                ref={(el) => {
                  rowRefs.current[item.id] = el;
                }}
              >
                <AdminFeatureRow
                  item={item}
                  highlighted={highlightId === item.id}
                  onUpdated={handleUpdated}
                  onDeleted={handleDeleted}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
