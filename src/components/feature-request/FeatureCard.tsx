"use client";

import { useState, type MouseEvent } from "react";
import { ChevronUp, MessageCircle } from "lucide-react";
import { cn } from "@/lib/cn";
import { STATUS_META, type FeatureRequest } from "@/lib/feature-requests";
import { LabelChip } from "./LabelChip";

function timeAgo(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const m = Math.round(diff / 60000);
  if (m < 1) return "just now";
  if (m < 60) return `${m}m ago`;
  const h = Math.round(m / 60);
  if (h < 24) return `${h}h ago`;
  const d = Math.round(h / 24);
  if (d < 30) return `${d}d ago`;
  const mo = Math.round(d / 30);
  return `${mo}mo ago`;
}

type Props = {
  readonly item: FeatureRequest;
  readonly voted: boolean;
  readonly compact?: boolean;
  readonly showStatus?: boolean;
  readonly onVote: (id: string, nextVoted: boolean) => void;
  readonly onOpen: (item: FeatureRequest) => void;
};

export function FeatureCard({
  item,
  voted,
  compact,
  showStatus,
  onVote,
  onOpen,
}: Props) {
  const [busy, setBusy] = useState(false);
  const status = STATUS_META[item.status];

  async function handleVote(e: MouseEvent) {
    e.stopPropagation();
    if (busy) return;
    setBusy(true);
    const nextVoted = !voted;
    onVote(item.id, nextVoted);
    try {
      await fetch(`/api/feature-requests/${item.id}/vote`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ direction: nextVoted ? "up" : "down" }),
      });
    } catch {
      onVote(item.id, !nextVoted);
    } finally {
      setBusy(false);
    }
  }

  return (
    <article
      className={cn(
        "group relative rounded-2xl border border-white/[0.08] bg-white/[0.03] backdrop-blur-xl transition-all duration-200",
        "hover:border-gold-300/25 hover:bg-white/[0.05]",
        "focus-within:ring-2 focus-within:ring-gold-300 focus-within:ring-offset-2 focus-within:ring-offset-ink-950",
        compact ? "p-4" : "p-5"
      )}
    >
      {/* Full-card click target — covers the card behind the vote button */}
      <button
        type="button"
        onClick={() => onOpen(item)}
        aria-label={`Open details for ${item.title}`}
        className="absolute inset-0 z-0 rounded-2xl focus:outline-none cursor-pointer"
      />

      <div className="relative z-10 flex gap-4 pointer-events-none">
        <button
          type="button"
          aria-pressed={voted}
          aria-label={voted ? "Remove your vote" : "Upvote this request"}
          onClick={handleVote}
          className={cn(
            "pointer-events-auto flex h-14 w-12 shrink-0 flex-col items-center justify-center rounded-xl border transition-all duration-200",
            "focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-300",
            voted
              ? "border-gold-300/60 bg-gold-gradient text-ink-950 shadow-gold-glow"
              : "border-white/10 bg-white/[0.04] text-white/80 hover:border-gold-300/40 hover:text-gold-100"
          )}
        >
          <ChevronUp
            className={cn(
              "h-4 w-4 transition-transform",
              voted ? "stroke-[2.5]" : "stroke-2",
              !voted && "group-hover:-translate-y-0.5"
            )}
          />
          <span className="text-sm font-semibold leading-none mt-0.5">
            {item.votes}
          </span>
        </button>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2 mb-1.5">
            <LabelChip label={item.label} />
            {showStatus && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[10px] uppercase tracking-wide text-white/65">
                <span className={cn("h-1.5 w-1.5 rounded-full", status.dot)} />
                {status.name}
              </span>
            )}
            <span className="text-[11px] text-white/40">{timeAgo(item.createdAt)}</span>
          </div>
          <h3
            className={cn(
              "font-semibold text-white leading-snug",
              compact ? "text-[15px]" : "text-base"
            )}
          >
            {item.title}
          </h3>
          <p
            className={cn(
              "mt-1.5 text-white/65 leading-relaxed",
              compact ? "text-[13px] line-clamp-2" : "text-sm line-clamp-3"
            )}
          >
            {item.body}
          </p>
          <div className="mt-3 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 text-[11px] text-white/40">
              <span>
                by{" "}
                <span className="text-white/65">
                  {item.anonymous ? "Anonymous" : item.username}
                </span>
              </span>
              <span
                className="inline-flex items-center gap-1 text-white/45"
                aria-label={`${item.comments.length} comments`}
                title="Open to view or add a comment"
              >
                <MessageCircle className="h-3 w-3" />
                {item.comments.length}
              </span>
            </div>
            <span className="text-[11px] text-white/35 opacity-0 group-hover:opacity-100 transition-opacity">
              View details →
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}
