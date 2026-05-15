"use client";

import { useEffect, useState } from "react";
import {
  ChevronDown,
  ChevronUp,
  Loader2,
  MessageCircle,
  Send,
  Trash2,
} from "lucide-react";
import { cn } from "@/lib/cn";
import {
  STATUS_META,
  type FeatureComment,
  type FeatureRequest,
  type FeatureStatus,
} from "@/lib/feature-requests";
import { LabelChip } from "@/components/feature-request/LabelChip";

const STATUS_OPTIONS: FeatureStatus[] = [
  "considering",
  "in-progress",
  "completed",
  "declined",
];

function timeAgo(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const m = Math.round(diff / 60000);
  if (m < 1) return "just now";
  if (m < 60) return `${m}m ago`;
  const h = Math.round(m / 60);
  if (h < 24) return `${h}h ago`;
  const d = Math.round(h / 24);
  if (d < 30) return `${d}d ago`;
  return `${Math.round(d / 30)}mo ago`;
}

type Props = {
  readonly item: FeatureRequest;
  readonly highlighted: boolean;
  readonly onUpdated: (item: FeatureRequest) => void;
  readonly onDeleted: (id: string) => void;
};

export function AdminFeatureRow({ item, highlighted, onUpdated, onDeleted }: Props) {
  const status = STATUS_META[item.status];
  const [expanded, setExpanded] = useState(highlighted);
  const [savingStatus, setSavingStatus] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pulse, setPulse] = useState(highlighted);

  useEffect(() => {
    if (!highlighted) return;
    setExpanded(true);
    setPulse(true);
    const t = globalThis.setTimeout(() => setPulse(false), 2400);
    return () => globalThis.clearTimeout(t);
  }, [highlighted]);

  async function handleStatusChange(next: FeatureStatus) {
    if (next === item.status || savingStatus) return;
    setSavingStatus(true);
    setError(null);
    try {
      const res = await fetch(`/api/admin/feature-requests/${item.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: next }),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error ?? "Couldn't update status.");
        return;
      }
      onUpdated(json.item as FeatureRequest);
    } catch {
      setError("Network hiccup — try again.");
    } finally {
      setSavingStatus(false);
    }
  }

  async function handleDelete() {
    if (deleting) return;
    setDeleting(true);
    setError(null);
    try {
      const res = await fetch(`/api/admin/feature-requests/${item.id}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        const json = await res.json().catch(() => ({}));
        setError(json.error ?? "Couldn't delete.");
        return;
      }
      onDeleted(item.id);
    } catch {
      setError("Network hiccup — try again.");
    } finally {
      setDeleting(false);
    }
  }

  return (
    <article
      className={cn(
        "rounded-2xl border bg-white/[0.03] backdrop-blur-xl transition-all duration-500",
        pulse
          ? "border-gold-300/60 shadow-[0_0_36px_rgba(220,179,59,0.25)] ring-2 ring-gold-300/30"
          : "border-white/[0.08]"
      )}
    >
      <div className="p-4 sm:p-5">
        <div className="flex gap-4">
          <div className="flex h-12 w-11 shrink-0 flex-col items-center justify-center rounded-xl border border-white/10 bg-white/[0.04]">
            <ChevronUp className="h-3.5 w-3.5 text-white/55" />
            <span className="text-sm font-semibold text-white mt-0.5 leading-none">
              {item.votes}
            </span>
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2 mb-1.5">
              <LabelChip label={item.label} />
              <span
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[10px] uppercase tracking-wide text-white/75",
                  status.tone
                )}
              >
                <span className={cn("h-1.5 w-1.5 rounded-full", status.dot)} />
                {status.name}
              </span>
              <span className="text-[11px] text-white/40">
                {timeAgo(item.createdAt)}
              </span>
            </div>
            <h3 className="text-base font-semibold text-white leading-snug">
              {item.title}
            </h3>
            <p className="mt-1.5 text-sm text-white/65 leading-relaxed line-clamp-2">
              {item.body}
            </p>
            <div className="mt-2 flex items-center gap-3 text-[11px] text-white/45">
              <span>
                by{" "}
                <span className="text-white/70">
                  {item.anonymous ? "Anonymous" : item.username}
                </span>
                {item.email && (
                  <>
                    {" "}
                    <span className="text-white/40">&lt;{item.email}&gt;</span>
                  </>
                )}
              </span>
              <span className="inline-flex items-center gap-1">
                <MessageCircle className="h-3 w-3" />
                {item.comments.length}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-white/[0.06] pt-3">
          <div className="inline-flex items-center gap-1.5">
            <label
              htmlFor={`status-${item.id}`}
              className="text-[11px] uppercase tracking-wider text-white/45"
            >
              Status
            </label>
            <div className="relative">
              <select
                id={`status-${item.id}`}
                value={item.status}
                onChange={(e) => handleStatusChange(e.target.value as FeatureStatus)}
                disabled={savingStatus}
                className="appearance-none rounded-lg border border-white/10 bg-white/[0.04] pl-3 pr-7 h-8 text-xs text-white focus:border-gold-300/40 focus:outline-none focus:ring-2 focus:ring-gold-300/20 transition disabled:opacity-50"
              >
                {STATUS_OPTIONS.map((s) => (
                  <option key={s} value={s} className="bg-ink-900">
                    {STATUS_META[s].name}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 h-3 w-3 text-white/45 pointer-events-none" />
            </div>
            {savingStatus && <Loader2 className="h-3.5 w-3.5 animate-spin text-white/55" />}
          </div>

          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] h-8 px-3 text-xs text-white/80 hover:text-white hover:border-white/20 transition"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            {expanded ? "Hide" : "Reply / view"}
          </button>

          {confirmDelete ? (
            <div className="inline-flex items-center gap-1.5 ml-auto">
              <span className="text-[11px] text-rose-200">Delete this request?</span>
              <button
                type="button"
                onClick={handleDelete}
                disabled={deleting}
                className="inline-flex items-center gap-1.5 rounded-lg border border-rose-400/40 bg-rose-400/15 h-8 px-3 text-xs font-medium text-rose-100 hover:bg-rose-400/25 transition disabled:opacity-60"
              >
                {deleting && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                Confirm
              </button>
              <button
                type="button"
                onClick={() => setConfirmDelete(false)}
                className="rounded-lg h-8 px-2 text-xs text-white/55 hover:text-white"
              >
                Cancel
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmDelete(true)}
              className="ml-auto inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] h-8 px-3 text-xs text-white/75 hover:text-rose-100 hover:border-rose-400/40 transition"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Delete
            </button>
          )}
        </div>

        {error && (
          <p className="mt-2 text-[11px] text-rose-200">{error}</p>
        )}
      </div>

      {expanded && (
        <div className="border-t border-white/[0.06] px-4 sm:px-5 py-4 space-y-3">
          {item.comments.length === 0 ? (
            <p className="text-xs text-white/45 italic">
              No comments yet.
            </p>
          ) : (
            <ul className="space-y-2.5">
              {item.comments.map((c) => (
                <li key={c.id}>
                  <AdminCommentBubble comment={c} />
                </li>
              ))}
            </ul>
          )}

          <AdminReplyForm
            requestId={item.id}
            onReplied={(next) => onUpdated(next)}
          />
        </div>
      )}
    </article>
  );
}

function AdminCommentBubble({ comment }: { readonly comment: FeatureComment }) {
  return (
    <div
      className={cn(
        "rounded-xl border px-3 py-2",
        comment.isAdmin
          ? "border-gold-300/40 bg-gold-300/[0.05]"
          : "border-white/[0.08] bg-white/[0.02]"
      )}
    >
      <div className="flex items-center gap-2 text-[11px] mb-0.5">
        <span
          className={cn(
            "font-medium",
            comment.isAdmin ? "text-gold-100" : "text-white/85"
          )}
        >
          {comment.username}
        </span>
        {comment.isAdmin && (
          <span className="inline-flex items-center rounded-full bg-gold-gradient px-1.5 py-0.5 text-[9px] font-semibold text-ink-950">
            Ihsan
          </span>
        )}
        <span className="text-white/35">·</span>
        <span className="text-white/40">{timeAgo(comment.createdAt)}</span>
      </div>
      <p className="text-[13px] text-white/75 leading-relaxed whitespace-pre-wrap">
        {comment.body}
      </p>
    </div>
  );
}

function AdminReplyForm({
  requestId,
  onReplied,
}: {
  readonly requestId: string;
  readonly onReplied: (item: FeatureRequest) => void;
}) {
  const [body, setBody] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (submitting || !body.trim()) return;
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch(
        `/api/admin/feature-requests/${requestId}/comments`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ body }),
        }
      );
      const json = await res.json();
      if (!res.ok) {
        setError(json.error ?? "Couldn't post reply.");
        return;
      }
      onReplied(json.item as FeatureRequest);
      setBody("");
    } catch {
      setError("Network hiccup — try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-xl border border-white/10 bg-white/[0.02] p-2.5"
    >
      <textarea
        value={body}
        onChange={(e) => setBody(e.target.value)}
        rows={2}
        maxLength={2000}
        required
        placeholder="Reply as Ihsan…"
        className="w-full bg-transparent text-sm text-white placeholder:text-white/30 resize-none focus:outline-none px-1 py-1"
      />
      <div className="flex items-center gap-2 mt-1 pt-1 border-t border-white/[0.06]">
        <span className="text-[11px] text-gold-200/80">
          Posts as Ihsan · visible to everyone
        </span>
        <button
          type="submit"
          disabled={submitting || !body.trim()}
          className="ml-auto inline-flex items-center gap-1.5 rounded-lg bg-gold-gradient h-8 px-3 text-xs font-semibold text-ink-950 shadow-[0_0_14px_rgba(220,179,59,0.18)] hover:brightness-110 transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {submitting ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
          ) : (
            <Send className="h-3.5 w-3.5" />
          )}
          Reply
        </button>
      </div>
      {error && <p className="mt-1.5 text-[11px] text-rose-200">{error}</p>}
    </form>
  );
}
