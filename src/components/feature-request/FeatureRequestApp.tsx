"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  Check,
  ChevronDown,
  Filter,
  Inbox,
  LayoutGrid,
  List as ListIcon,
  Plus,
  Search,
  Sparkles,
  TrendingUp,
  X,
} from "lucide-react";
import { cn } from "@/lib/cn";
import {
  LABELS,
  PAGE_SIZE,
  STATUS_META,
  type FeatureLabel,
  type FeatureRequest,
  type FeatureStatus,
  type SortMode,
} from "@/lib/feature-requests";
import { FeatureCard } from "./FeatureCard";
import { FeatureDetail } from "./FeatureDetail";
import { SubmitForm } from "./SubmitForm";

type View = "list" | "board";
const VOTES_KEY = "ihsan:feature-votes";
const BOARD_STATUSES: FeatureStatus[] = ["considering", "in-progress", "completed"];

function readVotes(): Set<string> {
  if (globalThis.window === undefined) return new Set();
  try {
    const raw = globalThis.localStorage.getItem(VOTES_KEY);
    if (!raw) return new Set();
    return new Set(JSON.parse(raw) as string[]);
  } catch {
    return new Set();
  }
}

function persistVotes(set: Set<string>) {
  if (globalThis.window === undefined) return;
  globalThis.localStorage.setItem(VOTES_KEY, JSON.stringify(Array.from(set)));
}

export function FeatureRequestApp({
  initialItems,
}: {
  readonly initialItems: readonly FeatureRequest[];
}) {
  const [items, setItems] = useState<FeatureRequest[]>([...initialItems]);
  const [loading, setLoading] = useState(false);
  const [view, setView] = useState<View>("list");
  const [sort, setSort] = useState<SortMode>("top");
  const [boardStatus, setBoardStatus] = useState<FeatureStatus>("considering");
  const [labelFilter, setLabelFilter] = useState<Set<FeatureLabel>>(new Set());
  const [query, setQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [formOpen, setFormOpen] = useState(false);
  const [detail, setDetail] = useState<FeatureRequest | null>(null);
  const [voted, setVoted] = useState<Set<string>>(new Set());
  const searchParams = useSearchParams();
  const highlightId = searchParams.get("id");
  const openedHighlightRef = useRef(false);

  useEffect(() => {
    setVoted(readVotes());
  }, []);

  // Auto-open the detail view when arriving from an email link (?id=…)
  useEffect(() => {
    if (!highlightId || openedHighlightRef.current) return;
    const match = items.find((i) => i.id === highlightId);
    if (match) {
      setDetail(match);
      openedHighlightRef.current = true;
    }
  }, [highlightId, items]);

  // Refresh from server once on mount so votes stay live across sessions
  useEffect(() => {
    let cancelled = false;
    const run = async () => {
      setLoading(true);
      try {
        const res = await fetch("/api/feature-requests", { cache: "no-store" });
        const json = await res.json();
        if (!cancelled && Array.isArray(json.items)) {
          setItems(json.items as FeatureRequest[]);
        }
      } catch {
        // keep initialItems
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    run();
    return () => {
      cancelled = true;
    };
  }, []);

  // Reset list pagination when filters/sort/search change
  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [labelFilter, sort, query]);

  // Keep the detail in sync with the latest item (vote counts change live)
  const liveDetail = useMemo(
    () => (detail ? items.find((i) => i.id === detail.id) ?? null : null),
    [detail, items]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let base = items;
    if (labelFilter.size > 0) {
      base = base.filter((i) => labelFilter.has(i.label));
    }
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
  }, [items, labelFilter, sort, query]);

  const visible = filtered.slice(0, visibleCount);
  const hasMore = visible.length < filtered.length;

  function toggleLabel(label: FeatureLabel) {
    setLabelFilter((prev) => {
      const next = new Set(prev);
      if (next.has(label)) next.delete(label);
      else next.add(label);
      return next;
    });
  }

  function clearFilters() {
    setLabelFilter(new Set());
    setQuery("");
  }

  function handleVote(id: string, nextVoted: boolean) {
    setItems((prev) =>
      prev.map((i) =>
        i.id === id ? { ...i, votes: Math.max(0, i.votes + (nextVoted ? 1 : -1)) } : i
      )
    );
    setVoted((prev) => {
      const next = new Set(prev);
      if (nextVoted) next.add(id);
      else next.delete(id);
      persistVotes(next);
      return next;
    });
  }

  function handleCreated(item: FeatureRequest) {
    setItems((prev) => [item, ...prev]);
    setVoted((prev) => {
      const next = new Set(prev);
      next.add(item.id);
      persistVotes(next);
      return next;
    });
  }

  function handleCommentAdded(id: string, nextItem: FeatureRequest) {
    setItems((prev) => prev.map((i) => (i.id === id ? nextItem : i)));
  }

  const filtersActive = labelFilter.size > 0 || query.trim().length > 0;

  return (
    <div>
      {/* Toolbar */}
      <div className="relative z-20 mb-6">
        <div className="rounded-2xl border border-white/[0.08] bg-ink-900/75 backdrop-blur-xl shadow-glass">
          {/* Top row — search + primary CTA */}
          <div className="flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-2.5 sm:py-3">
            <div className="relative flex-1 min-w-0">
              <Search className="absolute left-3 sm:left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-white/45 pointer-events-none" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search ideas…"
                className="w-full rounded-xl border border-white/10 bg-white/[0.03] pl-9 sm:pl-10 pr-9 h-10 text-base sm:text-sm text-white placeholder:text-white/35 focus:border-gold-300/50 focus:outline-none focus:ring-2 focus:ring-gold-300/20 transition"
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

            <button
              type="button"
              onClick={() => setFormOpen(true)}
              aria-label="New idea"
              className="shrink-0 inline-flex items-center gap-1.5 rounded-xl bg-gold-gradient h-10 px-3 sm:px-4 text-sm font-semibold text-ink-950 shadow-gold-glow hover:shadow-gold-glow-lg hover:brightness-110 transition"
            >
              <Plus className="h-4 w-4" />
              <span className="hidden sm:inline">New idea</span>
              <span className="sm:hidden">New</span>
            </button>
          </div>

          <div className="h-px bg-white/[0.06]" />

          {/* Bottom row — view, sort, filters */}
          <div className="flex flex-wrap items-center gap-x-2 sm:gap-x-4 gap-y-2 sm:gap-y-3 px-3 sm:px-4 py-2.5 sm:py-3">
            {/* View toggle */}
            <div className="inline-flex rounded-lg border border-white/10 bg-white/[0.03] p-0.5">
              <button
                type="button"
                onClick={() => setView("list")}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-md px-2.5 sm:px-3 h-8 text-xs font-medium transition-all",
                  view === "list"
                    ? "bg-gold-gradient text-ink-950 shadow-[0_0_18px_rgba(220,179,59,0.25)]"
                    : "text-white/65 hover:text-white"
                )}
              >
                <ListIcon className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">List</span>
              </button>
              <button
                type="button"
                onClick={() => setView("board")}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-md px-2.5 sm:px-3 h-8 text-xs font-medium transition-all",
                  view === "board"
                    ? "bg-gold-gradient text-ink-950 shadow-[0_0_18px_rgba(220,179,59,0.25)]"
                    : "text-white/65 hover:text-white"
                )}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Board</span>
              </button>
            </div>

            {view === "list" && (
              <>
                <div className="h-6 w-px bg-white/10 hidden sm:block" />
                <div className="inline-flex items-center gap-2">
                  <span className="hidden sm:inline text-[11px] uppercase tracking-wider text-white/40">
                    Sort
                  </span>
                  <div className="inline-flex rounded-lg border border-white/10 bg-white/[0.03] p-0.5">
                    <button
                      type="button"
                      onClick={() => setSort("top")}
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-md px-2.5 h-8 text-xs font-medium transition-all",
                        sort === "top"
                          ? "bg-white/[0.08] text-white"
                          : "text-white/55 hover:text-white"
                      )}
                    >
                      <TrendingUp className="h-3.5 w-3.5" />
                      Top
                    </button>
                    <button
                      type="button"
                      onClick={() => setSort("new")}
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-md px-2.5 h-8 text-xs font-medium transition-all",
                        sort === "new"
                          ? "bg-white/[0.08] text-white"
                          : "text-white/55 hover:text-white"
                      )}
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      New
                    </button>
                  </div>
                </div>
              </>
            )}

            <div className="h-6 w-px bg-white/10 hidden md:block" />

            {/* Mobile: board status switcher (only in board view) */}
            {view === "board" && (
              <div className="md:hidden">
                <BoardStatusDropdown
                  value={boardStatus}
                  onChange={setBoardStatus}
                />
              </div>
            )}

            {/* Mobile: filter dropdown — pinned to the right of the row */}
            <div className="md:hidden ml-auto">
              <FilterDropdown
                labelFilter={labelFilter}
                onToggle={toggleLabel}
                onClear={clearFilters}
              />
            </div>

            {/* Desktop: chip row */}
            <div className="hidden md:flex flex-wrap items-center gap-1.5 flex-1 min-w-0">
              <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-white/40 mr-1 whitespace-nowrap">
                <Filter className="h-3 w-3" />
                Filter
                <button
                  type="button"
                  onClick={clearFilters}
                  aria-label="Clear filters"
                  className={cn(
                    "ml-1 inline-flex items-center gap-1 rounded-full border px-2 h-6 text-[10px] font-medium transition-all",
                    filtersActive
                      ? "border-white/15 bg-white/[0.04] text-white/70 hover:text-white hover:border-white/25 opacity-100"
                      : "border-transparent bg-transparent text-transparent pointer-events-none opacity-0"
                  )}
                >
                  <X className="h-2.5 w-2.5" />
                  Clear
                </button>
              </span>
              {LABELS.map((l) => {
                const active = labelFilter.has(l.value);
                return (
                  <button
                    key={l.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleLabel(l.value)}
                    className={cn(
                      "rounded-full border px-3 h-7 text-[11px] uppercase tracking-wide font-medium transition-all",
                      active
                        ? "border-gold-300/50 bg-gold-300/10 text-gold-100 shadow-[0_0_14px_rgba(220,179,59,0.12)]"
                        : "border-white/10 bg-white/[0.03] text-white/60 hover:text-white hover:border-white/20"
                    )}
                  >
                    {l.name}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      {view === "list" ? (
        <ListView
          items={visible}
          voted={voted}
          onVote={handleVote}
          onOpen={setDetail}
          loading={loading && items === initialItems}
          hasMore={hasMore}
          onLoadMore={() => setVisibleCount((c) => c + PAGE_SIZE)}
          totalShown={visible.length}
          total={filtered.length}
          filtersActive={filtersActive}
          onClearFilters={clearFilters}
        />
      ) : (
        <BoardView
          items={filtered}
          voted={voted}
          onVote={handleVote}
          onOpen={setDetail}
          mobileStatus={boardStatus}
        />
      )}

      <SubmitForm
        open={formOpen}
        existing={items}
        onClose={() => setFormOpen(false)}
        onCreated={handleCreated}
        onOpenExisting={(item) => {
          setFormOpen(false);
          setDetail(item);
        }}
      />

      <FeatureDetail
        item={liveDetail}
        voted={liveDetail ? voted.has(liveDetail.id) : false}
        onClose={() => setDetail(null)}
        onVote={handleVote}
        onCommentAdded={handleCommentAdded}
      />
    </div>
  );
}

function BoardStatusDropdown({
  value,
  onChange,
}: {
  readonly value: FeatureStatus;
  readonly onChange: (s: FeatureStatus) => void;
}) {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const current = STATUS_META[value];

  useEffect(() => {
    if (!open) return;
    const onDocClick = (e: MouseEvent) => {
      if (!wrapperRef.current) return;
      if (!wrapperRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={wrapperRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="true"
        className={cn(
          "inline-flex items-center gap-1.5 rounded-lg border px-2.5 h-8 text-xs font-medium transition-all",
          open
            ? "border-gold-300/40 bg-gold-300/10 text-gold-100"
            : "border-white/10 bg-white/[0.03] text-white/80 hover:text-white hover:border-white/20"
        )}
      >
        <span className={cn("h-1.5 w-1.5 rounded-full", current.dot)} />
        {current.name}
        <ChevronDown
          className={cn("h-3.5 w-3.5 transition-transform", open && "rotate-180")}
        />
      </button>

      {open && (
        <div
          role="menu"
          className="absolute left-0 top-full mt-2 z-30 w-48 rounded-xl border border-white/10 bg-ink-900/95 backdrop-blur-2xl shadow-glass overflow-hidden"
        >
          <ul className="py-1">
            {BOARD_STATUSES.map((s) => {
              const meta = STATUS_META[s];
              const active = s === value;
              return (
                <li key={s}>
                  <button
                    type="button"
                    onClick={() => {
                      onChange(s);
                      setOpen(false);
                    }}
                    className={cn(
                      "w-full flex items-center gap-2.5 px-3 py-2.5 text-sm transition-colors",
                      active
                        ? "text-gold-100 bg-gold-300/[0.06]"
                        : "text-white/80 hover:bg-white/[0.04]"
                    )}
                  >
                    <span className={cn("h-2 w-2 rounded-full", meta.dot)} />
                    <span className="flex-1 text-left">{meta.name}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}

function FilterDropdown({
  labelFilter,
  onToggle,
  onClear,
}: {
  readonly labelFilter: Set<FeatureLabel>;
  readonly onToggle: (label: FeatureLabel) => void;
  readonly onClear: () => void;
}) {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const count = labelFilter.size;

  useEffect(() => {
    if (!open) return;
    const onDocClick = (e: MouseEvent) => {
      if (!wrapperRef.current) return;
      if (!wrapperRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={wrapperRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="true"
        className={cn(
          "inline-flex items-center gap-1.5 rounded-lg border px-3 h-8 text-xs font-medium transition-all",
          count > 0 || open
            ? "border-gold-300/40 bg-gold-300/10 text-gold-100"
            : "border-white/10 bg-white/[0.03] text-white/75 hover:text-white hover:border-white/20"
        )}
      >
        <Filter className="h-3.5 w-3.5" />
        {count > 0 && (
          <span className="inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-gold-gradient px-1 text-[10px] font-semibold text-ink-950">
            {count}
          </span>
        )}
        <ChevronDown
          className={cn(
            "h-3.5 w-3.5 transition-transform",
            open && "rotate-180"
          )}
        />
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 top-full mt-2 z-30 w-56 rounded-xl border border-white/10 bg-ink-900/95 backdrop-blur-2xl shadow-glass overflow-hidden"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-300/40 to-transparent"
          />
          <div className="px-3 pt-2.5 pb-1.5 flex items-center justify-between">
            <span className="text-[11px] uppercase tracking-wider text-white/45">
              Labels
            </span>
            {count > 0 && (
              <button
                type="button"
                onClick={onClear}
                className="text-[11px] text-white/55 hover:text-white transition"
              >
                Clear all
              </button>
            )}
          </div>
          <ul className="py-1">
            {LABELS.map((l) => {
              const active = labelFilter.has(l.value);
              return (
                <li key={l.value}>
                  <button
                    type="button"
                    role="menuitemcheckbox"
                    aria-checked={active}
                    onClick={() => onToggle(l.value)}
                    className={cn(
                      "w-full flex items-center gap-3 px-3 py-2.5 text-sm transition-colors",
                      active
                        ? "text-gold-100 bg-gold-300/[0.05]"
                        : "text-white/80 hover:bg-white/[0.04]"
                    )}
                  >
                    <span
                      className={cn(
                        "flex h-4 w-4 items-center justify-center rounded border transition-colors",
                        active
                          ? "bg-gold-gradient border-gold-300 text-ink-950"
                          : "border-white/20 bg-white/[0.02]"
                      )}
                    >
                      {active && <Check className="h-3 w-3" strokeWidth={3} />}
                    </span>
                    <span className="flex-1 text-left">{l.name}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}

function ListView({
  items,
  voted,
  onVote,
  onOpen,
  loading,
  hasMore,
  onLoadMore,
  totalShown,
  total,
  filtersActive,
  onClearFilters,
}: {
  readonly items: FeatureRequest[];
  readonly voted: Set<string>;
  readonly onVote: (id: string, nextVoted: boolean) => void;
  readonly onOpen: (item: FeatureRequest) => void;
  readonly loading: boolean;
  readonly hasMore: boolean;
  readonly onLoadMore: () => void;
  readonly totalShown: number;
  readonly total: number;
  readonly filtersActive: boolean;
  readonly onClearFilters: () => void;
}) {
  if (!loading && items.length === 0) {
    return (
      <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-12 text-center">
        <div className="mx-auto h-12 w-12 rounded-full bg-white/[0.04] flex items-center justify-center mb-4">
          <Inbox className="h-5 w-5 text-white/40" />
        </div>
        <p className="text-white/65 text-sm">
          {filtersActive
            ? "Nothing matches those filters."
            : "Nothing here yet — be the first to share an idea."}
        </p>
        {filtersActive && (
          <button
            type="button"
            onClick={onClearFilters}
            className="mt-4 inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.03] h-9 px-4 text-xs text-white/80 hover:text-white hover:border-gold-300/40 transition"
          >
            <X className="h-3 w-3" />
            Clear filters
          </button>
        )}
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {items.map((item) => (
          <FeatureCard
            key={item.id}
            item={item}
            voted={voted.has(item.id)}
            onVote={onVote}
            onOpen={onOpen}
            showStatus
          />
        ))}
      </div>

      <div className="mt-8 flex flex-col items-center gap-2">
        <p className="text-[11px] uppercase tracking-wider text-white/35">
          Showing {totalShown} of {total}
        </p>
        {hasMore && (
          <button
            type="button"
            onClick={onLoadMore}
            className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] h-10 px-5 text-sm text-white/80 hover:text-white hover:border-gold-300/40 hover:bg-white/[0.06] transition"
          >
            Load more
          </button>
        )}
      </div>
    </>
  );
}

function BoardView({
  items,
  voted,
  onVote,
  onOpen,
  mobileStatus,
}: {
  readonly items: FeatureRequest[];
  readonly voted: Set<string>;
  readonly onVote: (id: string, nextVoted: boolean) => void;
  readonly onOpen: (item: FeatureRequest) => void;
  readonly mobileStatus: FeatureStatus;
}) {
  const [counts, setCounts] = useState<Record<FeatureStatus, number>>({
    considering: PAGE_SIZE,
    "in-progress": PAGE_SIZE,
    completed: PAGE_SIZE,
    declined: PAGE_SIZE,
  });

  // Reset per-column pagination when the underlying list changes (filters/search)
  useEffect(() => {
    setCounts({
      considering: PAGE_SIZE,
      "in-progress": PAGE_SIZE,
      completed: PAGE_SIZE,
      declined: PAGE_SIZE,
    });
  }, [items]);

  const grouped = useMemo(() => {
    const map: Record<FeatureStatus, FeatureRequest[]> = {
      considering: [],
      "in-progress": [],
      completed: [],
      declined: [],
    };
    for (const item of items) {
      map[item.status].push(item);
    }
    for (const k of Object.keys(map) as FeatureStatus[]) {
      map[k].sort((a, b) => b.votes - a.votes);
    }
    return map;
  }, [items]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-start">
      {BOARD_STATUSES.map((status) => {
        const meta = STATUS_META[status];
        const list = grouped[status];
        const limit = counts[status];
        const visible = list.slice(0, limit);
        const hasMore = visible.length < list.length;
        return (
          <section
            key={status}
            className={cn(
              "rounded-2xl border backdrop-blur-xl p-3 sm:p-4 min-h-[200px]",
              meta.tone,
              status === mobileStatus ? "block" : "hidden md:block"
            )}
          >
            <header className="flex items-center justify-between mb-3 px-1">
              <div className="flex items-center gap-2">
                <span className={cn("h-2 w-2 rounded-full", meta.dot)} />
                <h3 className="text-sm font-semibold text-white">{meta.name}</h3>
                <span className="text-[11px] text-white/40">{list.length}</span>
              </div>
            </header>
            <p className="px-1 text-[12px] text-white/45 mb-3 leading-relaxed">
              {meta.description}
            </p>

            {list.length === 0 ? (
              <div className="rounded-xl border border-dashed border-white/10 bg-white/[0.01] p-5 text-center text-xs text-white/40">
                Nothing here yet.
              </div>
            ) : (
              <div className="space-y-2.5">
                {visible.map((item) => (
                  <FeatureCard
                    key={item.id}
                    item={item}
                    voted={voted.has(item.id)}
                    onVote={onVote}
                    onOpen={onOpen}
                    compact
                  />
                ))}
              </div>
            )}

            {hasMore && (
              <button
                type="button"
                onClick={() =>
                  setCounts((c) => ({ ...c, [status]: c[status] + PAGE_SIZE }))
                }
                className="mt-3 w-full inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.02] h-9 text-xs text-white/65 hover:text-white hover:border-gold-300/40 transition"
              >
                Load {Math.min(PAGE_SIZE, list.length - visible.length)} more
                <span className="text-white/35">
                  · {visible.length}/{list.length}
                </span>
              </button>
            )}
          </section>
        );
      })}
    </div>
  );
}
