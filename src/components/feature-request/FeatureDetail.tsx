"use client";

import { useEffect, useMemo, useState } from "react";
import { ChevronUp, Loader2, MessageCircle, Send, X } from "lucide-react";
import { cn } from "@/lib/cn";
import {
  STATUS_META,
  type FeatureComment,
  type FeatureRequest,
} from "@/lib/feature-requests";
import { LabelChip } from "./LabelChip";

type Props = {
  readonly item: FeatureRequest | null;
  readonly voted: boolean;
  readonly onClose: () => void;
  readonly onVote: (id: string, nextVoted: boolean) => void;
  readonly onCommentAdded: (id: string, next: FeatureRequest) => void;
};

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

export function FeatureDetail({
  item,
  voted,
  onClose,
  onVote,
  onCommentAdded,
}: Props) {
  useEffect(() => {
    if (!item) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    globalThis.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      globalThis.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [item, onClose]);

  if (!item) return null;

  const status = STATUS_META[item.status];
  const submitted = new Date(item.createdAt).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  async function handleVote() {
    if (!item) return;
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
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
    >
      <button
        type="button"
        aria-label="Close"
        onClick={onClose}
        className="absolute inset-0 bg-ink-950/70 backdrop-blur-md"
      />
      <div className="relative w-full sm:max-w-2xl max-h-[88vh] overflow-y-auto rounded-3xl border border-white/10 bg-ink-900/95 backdrop-blur-2xl shadow-glass">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-300/50 to-transparent"
        />

        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 right-4 z-10 h-9 w-9 inline-flex items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white/70 hover:text-white hover:border-white/20 transition"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="px-5 sm:px-8 pt-7 sm:pt-8 pb-7">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <LabelChip label={item.label} />
            <span
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-wide",
                status.tone
              )}
            >
              <span className={cn("h-1.5 w-1.5 rounded-full", status.dot)} />
              {status.name}
            </span>
          </div>

          <h2 className="text-2xl md:text-3xl font-semibold text-white tracking-tight leading-tight pr-10">
            {item.title}
          </h2>

          <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-white/45">
            <span>
              by{" "}
              <span className="text-white/75">
                {item.anonymous ? "Anonymous" : item.username}
              </span>
            </span>
            <span aria-hidden>·</span>
            <span>Submitted {submitted}</span>
          </div>

          <div className="mt-6 flex items-start gap-4">
            <button
              type="button"
              aria-pressed={voted}
              aria-label={voted ? "Remove your vote" : "Upvote this request"}
              onClick={handleVote}
              className={cn(
                "flex h-16 w-14 shrink-0 flex-col items-center justify-center rounded-2xl border transition-all duration-200",
                "focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-300",
                voted
                  ? "border-gold-300/60 bg-gold-gradient text-ink-950 shadow-gold-glow"
                  : "border-white/10 bg-white/[0.04] text-white/80 hover:border-gold-300/40 hover:text-gold-100"
              )}
            >
              <ChevronUp
                className={cn("h-5 w-5", voted ? "stroke-[2.5]" : "stroke-2")}
              />
              <span className="text-base font-semibold leading-none mt-1">
                {item.votes}
              </span>
            </button>

            <div className="min-w-0 flex-1 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4">
              <p className="whitespace-pre-wrap text-[15px] leading-relaxed text-white/80">
                {item.body}
              </p>
            </div>
          </div>

          <Comments item={item} onCommentAdded={onCommentAdded} />
        </div>
      </div>
    </div>
  );
}

function Comments({
  item,
  onCommentAdded,
}: {
  readonly item: FeatureRequest;
  readonly onCommentAdded: (id: string, next: FeatureRequest) => void;
}) {
  const sorted = useMemo(
    () =>
      [...item.comments].sort((a, b) => a.createdAt.localeCompare(b.createdAt)),
    [item.comments]
  );

  return (
    <section className="mt-8">
      <header className="flex items-center gap-2 mb-4">
        <MessageCircle className="h-4 w-4 text-white/55" />
        <h3 className="text-sm font-semibold text-white">
          Discussion{" "}
          <span className="text-white/40 font-normal">
            ({item.comments.length})
          </span>
        </h3>
      </header>

      {sorted.length === 0 ? (
        <p className="text-xs text-white/45 italic mb-5">
          No comments yet — be the first to chime in.
        </p>
      ) : (
        <ul className="space-y-3 mb-5">
          {sorted.map((c) => (
            <li key={c.id}>
              <CommentBubble comment={c} />
            </li>
          ))}
        </ul>
      )}

      <CommentForm
        item={item}
        onSubmitted={(next) => onCommentAdded(item.id, next)}
      />
    </section>
  );
}

function CommentBubble({ comment }: { readonly comment: FeatureComment }) {
  return (
    <div
      className={cn(
        "rounded-2xl border px-4 py-3",
        comment.isAdmin
          ? "border-gold-300/40 bg-gold-300/[0.05] shadow-[0_0_18px_rgba(220,179,59,0.08)]"
          : "border-white/[0.08] bg-white/[0.02]"
      )}
    >
      <div className="flex items-center gap-2 text-[11px] mb-1">
        <span
          className={cn(
            "font-medium",
            comment.isAdmin ? "text-gold-100" : "text-white/85"
          )}
        >
          {comment.username}
        </span>
        {comment.isAdmin && (
          <span className="inline-flex items-center rounded-full bg-gold-gradient px-2 py-0.5 text-[10px] font-semibold text-ink-950">
            Ihsan team
          </span>
        )}
        <span className="text-white/35">·</span>
        <span className="text-white/40">{timeAgo(comment.createdAt)}</span>
      </div>
      <p
        className={cn(
          "text-sm leading-relaxed whitespace-pre-wrap",
          comment.isAdmin ? "text-white/90" : "text-white/75"
        )}
      >
        {comment.body}
      </p>
    </div>
  );
}

function CommentForm({
  item,
  onSubmitted,
}: {
  readonly item: FeatureRequest;
  readonly onSubmitted: (next: FeatureRequest) => void;
}) {
  const [body, setBody] = useState("");
  const [username, setUsername] = useState("");
  const [anonymous, setAnonymous] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (submitting) return;
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch(`/api/feature-requests/${item.id}/comments`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ body, username, anonymous }),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error ?? "Couldn't post that.");
        return;
      }
      setBody("");
      setUsername("");
      setAnonymous(false);
      onSubmitted(json.item as FeatureRequest);
    } catch {
      setError("Network hiccup — try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-white/10 bg-white/[0.02] p-3"
    >
      <textarea
        value={body}
        onChange={(e) => setBody(e.target.value)}
        rows={3}
        maxLength={1000}
        required
        placeholder="Share your thoughts…"
        className="w-full bg-transparent text-base sm:text-sm text-white placeholder:text-white/30 resize-none focus:outline-none px-1 py-1"
      />
      <div className="flex flex-wrap items-center gap-2 mt-2 pt-2 border-t border-white/[0.06]">
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          disabled={anonymous}
          required={!anonymous}
          maxLength={48}
          placeholder="Your name"
          className="flex-1 min-w-[8rem] rounded-lg border border-white/10 bg-white/[0.03] px-3 h-8 text-xs text-white placeholder:text-white/30 focus:border-gold-300/40 focus:outline-none focus:ring-1 focus:ring-gold-300/20 transition disabled:opacity-40"
        />
        <label className="inline-flex items-center gap-2 text-[11px] text-white/65 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={anonymous}
            onChange={(e) => setAnonymous(e.target.checked)}
            className="peer sr-only"
          />
          <span className="relative h-4 w-7 rounded-full bg-white/10 peer-checked:bg-gold-gradient transition-colors">
            <span
              className={cn(
                "absolute top-0.5 left-0.5 h-3 w-3 rounded-full bg-white shadow transition-transform",
                anonymous && "translate-x-3"
              )}
            />
          </span>
          Anonymous
        </label>

        <button
          type="submit"
          disabled={submitting || !body.trim()}
          className="inline-flex items-center gap-1.5 rounded-lg bg-gold-gradient h-8 px-3 text-xs font-semibold text-ink-950 shadow-[0_0_14px_rgba(220,179,59,0.18)] hover:brightness-110 transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {submitting ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
          ) : (
            <Send className="h-3.5 w-3.5" />
          )}
          Post
        </button>
      </div>
      {error && (
        <p className="mt-2 text-[11px] text-rose-200">{error}</p>
      )}
    </form>
  );
}
