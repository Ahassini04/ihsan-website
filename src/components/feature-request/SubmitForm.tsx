"use client";

import { useMemo, useRef, useState, type FormEvent } from "react";
import {
  ChevronUp,
  Check,
  ImagePlus,
  Loader2,
  Search,
  Send,
  X,
} from "lucide-react";
import { cn } from "@/lib/cn";
import {
  LABELS,
  type FeatureLabel,
  type FeatureRequest,
} from "@/lib/feature-requests";
import { LabelChip } from "./LabelChip";

type Props = {
  readonly open: boolean;
  readonly existing: readonly FeatureRequest[];
  readonly onClose: () => void;
  readonly onCreated: (item: FeatureRequest) => void;
  readonly onOpenExisting: (item: FeatureRequest) => void;
};

function tokenize(s: string): string[] {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((t) => t.length > 2);
}

const STOPWORDS = new Set([
  "the", "and", "for", "with", "from", "this", "that", "have",
  "would", "could", "should", "into", "your", "you", "make", "more",
  "less", "but", "not", "are", "was", "were", "they", "them", "ihsan",
  "app", "feature", "bug", "please", "want", "need", "thanks",
]);

function similarity(query: string, candidate: string): number {
  const a = new Set(tokenize(query).filter((t) => !STOPWORDS.has(t)));
  const b = new Set(tokenize(candidate).filter((t) => !STOPWORDS.has(t)));
  if (a.size === 0 || b.size === 0) return 0;
  let intersection = 0;
  for (const t of a) if (b.has(t)) intersection++;
  const union = a.size + b.size - intersection;
  return intersection / union;
}

export function SubmitForm({
  open,
  existing,
  onClose,
  onCreated,
  onOpenExisting,
}: Props) {
  const [label, setLabel] = useState<FeatureLabel>("feature");
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [anonymous, setAnonymous] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [dismissedDupes, setDismissedDupes] = useState(false);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageError, setImageError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const dragDepthRef = useRef(0);

  function handleImageSelected(file: File | null) {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setImageError("That doesn't look like an image.");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setImageError("Image must be 10 MB or smaller.");
      return;
    }
    setImageError(null);
    if (imagePreview) URL.revokeObjectURL(imagePreview);
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  function clearImage() {
    if (imagePreview) URL.revokeObjectURL(imagePreview);
    setImageFile(null);
    setImagePreview(null);
  }

  function handleDragEnter(e: React.DragEvent) {
    e.preventDefault();
    e.stopPropagation();
    dragDepthRef.current += 1;
    if (e.dataTransfer.types.includes("Files")) {
      setIsDragging(true);
    }
  }

  function handleDragLeave(e: React.DragEvent) {
    e.preventDefault();
    e.stopPropagation();
    dragDepthRef.current = Math.max(0, dragDepthRef.current - 1);
    if (dragDepthRef.current === 0) setIsDragging(false);
  }

  function handleDragOver(e: React.DragEvent) {
    e.preventDefault();
    e.stopPropagation();
    e.dataTransfer.dropEffect = "copy";
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    e.stopPropagation();
    dragDepthRef.current = 0;
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0] ?? null;
    handleImageSelected(file);
  }

  const duplicates = useMemo(() => {
    if (title.trim().length < 6) return [];
    return existing
      .map((item) => ({
        item,
        score: similarity(title, `${item.title} ${item.body}`),
      }))
      .filter(({ score }) => score >= 0.25)
      .sort((a, b) => b.score - a.score)
      .slice(0, 3)
      .map(({ item }) => item);
  }, [existing, title]);

  function reset() {
    setTitle("");
    setBody("");
    setUsername("");
    setEmail("");
    setAnonymous(false);
    setLabel("feature");
    setError(null);
    setSuccess(false);
    setDismissedDupes(false);
    clearImage();
    setImageError(null);
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (submitting) return;
    setError(null);
    setSubmitting(true);
    try {
      const fileToSend = label === "bug" ? imageFile : null;
      let res: Response;
      if (fileToSend) {
        const fd = new FormData();
        fd.set("title", title);
        fd.set("body", body);
        fd.set("label", label);
        fd.set("anonymous", anonymous ? "true" : "false");
        fd.set("username", username);
        fd.set("email", email);
        fd.set("image", fileToSend);
        res = await fetch("/api/feature-requests", { method: "POST", body: fd });
      } else {
        res = await fetch("/api/feature-requests", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ title, body, label, anonymous, username, email }),
        });
      }
      const json = await res.json();
      if (!res.ok) {
        setError(json.error ?? "Something went wrong.");
        return;
      }
      onCreated(json.item as FeatureRequest);
      setSuccess(true);
      setTimeout(() => {
        reset();
        onClose();
      }, 1200);
    } catch {
      setError("Network hiccup — please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6"
      role="dialog"
      aria-modal="true"
    >
      <button
        type="button"
        aria-label="Close"
        onClick={onClose}
        className="absolute inset-0 bg-ink-950/70 backdrop-blur-md"
      />
      <div className="relative w-full sm:max-w-xl max-h-[92vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl border border-white/10 bg-ink-900/95 backdrop-blur-2xl shadow-glass">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-300/50 to-transparent"
        />

        <div className="flex items-start justify-between gap-3 px-5 sm:px-6 pt-5 pb-3">
          <div className="min-w-0">
            <h2 className="text-lg font-semibold text-white">Share an idea</h2>
            <p className="text-xs text-white/55 mt-0.5">
              Feature ideas, bug reports, anything that would make Ihsan better.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="shrink-0 h-9 w-9 inline-flex items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white/70 hover:text-white hover:border-white/20 transition"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="px-5 sm:px-6 pb-6 space-y-5">
          <div>
            <label className="block text-xs font-medium uppercase tracking-wider text-white/55 mb-2">
              Type
            </label>
            <div className="flex flex-wrap gap-1.5">
              {LABELS.map((l) => {
                const active = l.value === label;
                return (
                  <button
                    type="button"
                    key={l.value}
                    onClick={() => setLabel(l.value)}
                    className={cn(
                      "rounded-full border px-3 py-1.5 text-xs transition-all",
                      active
                        ? "border-gold-300/60 bg-gold-300/15 text-gold-100 shadow-[0_0_20px_rgba(220,179,59,0.15)]"
                        : "border-white/10 bg-white/[0.03] text-white/70 hover:border-white/20 hover:text-white"
                    )}
                  >
                    {l.name}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label htmlFor="fr-title" className="block text-xs font-medium uppercase tracking-wider text-white/55 mb-2">
              Title
            </label>
            <input
              id="fr-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              maxLength={120}
              required
              placeholder="A short, clear summary"
              className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 h-11 text-base sm:text-sm text-white placeholder:text-white/30 focus:border-gold-300/50 focus:outline-none focus:ring-2 focus:ring-gold-300/20 transition"
            />

            {duplicates.length > 0 && !dismissedDupes && (
              <div className="mt-3 rounded-xl border border-gold-300/25 bg-gold-300/[0.04] p-3">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider font-medium text-gold-100">
                    <Search className="h-3 w-3" />
                    Similar ideas already exist
                  </div>
                  <button
                    type="button"
                    onClick={() => setDismissedDupes(true)}
                    className="text-[11px] text-white/55 hover:text-white transition"
                  >
                    Dismiss
                  </button>
                </div>
                <p className="text-[11px] text-white/55 mb-2.5 leading-relaxed">
                  Upvoting an existing idea helps it rise faster. Or continue if yours is different.
                </p>
                <ul className="space-y-1.5">
                  {duplicates.map((d) => (
                    <li key={d.id}>
                      <button
                        type="button"
                        onClick={() => onOpenExisting(d)}
                        className="w-full text-left group flex items-start gap-2.5 rounded-lg border border-white/10 bg-white/[0.03] hover:bg-white/[0.06] hover:border-gold-300/30 px-3 py-2 transition"
                      >
                        <span className="flex flex-col items-center justify-center shrink-0 rounded-md border border-white/10 bg-white/[0.04] w-9 h-9 mt-0.5">
                          <ChevronUp className="h-3 w-3 text-white/75" />
                          <span className="text-[11px] font-semibold text-white leading-none mt-0.5">
                            {d.votes}
                          </span>
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="flex items-center gap-2 mb-0.5">
                            <LabelChip label={d.label} />
                          </span>
                          <span className="block text-sm text-white/90 group-hover:text-white font-medium leading-snug truncate">
                            {d.title}
                          </span>
                        </span>
                        <span className="text-[11px] text-gold-100/70 self-center shrink-0">
                          View →
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div>
            <label htmlFor="fr-body" className="block text-xs font-medium uppercase tracking-wider text-white/55 mb-2">
              Describe it
            </label>
            <textarea
              id="fr-body"
              value={body}
              onChange={(e) => setBody(e.target.value)}
              maxLength={2000}
              required
              rows={5}
              placeholder="What would change, why it matters, how you'd use it…"
              className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-base sm:text-sm text-white placeholder:text-white/30 focus:border-gold-300/50 focus:outline-none focus:ring-2 focus:ring-gold-300/20 transition resize-none"
            />
            <div className="mt-1.5 text-right text-[11px] text-white/35">
              {body.length}/2000
            </div>
          </div>

          {label === "bug" && (
            <div>
              <p className="block text-xs font-medium uppercase tracking-wider text-white/55 mb-2">
                Screenshot{" "}
                <span className="normal-case text-white/35">(optional)</span>
              </p>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/png,image/jpeg,image/webp,image/gif"
                onChange={(e) =>
                  handleImageSelected(e.target.files?.[0] ?? null)
                }
                className="sr-only"
                id="fr-image"
              />

              {imagePreview ? (
                <div className="relative rounded-xl border border-white/10 bg-white/[0.03] p-2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={imagePreview}
                    alt="Attached screenshot"
                    className="block max-h-56 w-auto mx-auto rounded-lg"
                  />
                  <button
                    type="button"
                    onClick={clearImage}
                    aria-label="Remove screenshot"
                    className="absolute top-3 right-3 h-7 w-7 inline-flex items-center justify-center rounded-full border border-white/10 bg-ink-900/80 text-white/80 hover:text-white hover:border-white/30 backdrop-blur transition"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                  <p className="mt-2 text-[11px] text-white/45 text-center">
                    Sent privately to the Ihsan team — never stored on the site.
                  </p>
                </div>
              ) : (
                <label
                  htmlFor="fr-image"
                  onDragEnter={handleDragEnter}
                  onDragLeave={handleDragLeave}
                  onDragOver={handleDragOver}
                  onDrop={handleDrop}
                  className={cn(
                    "flex flex-col items-center justify-center gap-1.5 rounded-xl border-2 border-dashed cursor-pointer transition px-4 py-7 text-center",
                    isDragging
                      ? "border-gold-300/70 bg-gold-300/[0.08] scale-[1.01] shadow-[0_0_28px_rgba(220,179,59,0.18)]"
                      : "border-white/15 bg-white/[0.02] hover:border-gold-300/40 hover:bg-white/[0.04]"
                  )}
                >
                  <ImagePlus
                    className={cn(
                      "h-5 w-5 transition-colors",
                      isDragging ? "text-gold-200" : "text-white/55"
                    )}
                  />
                  <span
                    className={cn(
                      "text-sm transition-colors",
                      isDragging ? "text-gold-100" : "text-white/75"
                    )}
                  >
                    {isDragging ? (
                      "Drop to attach"
                    ) : (
                      <>
                        <span className="hidden sm:inline">
                          Drag and drop or click to add a screenshot
                        </span>
                        <span className="sm:hidden">Tap to add a screenshot</span>
                      </>
                    )}
                  </span>
                  <span className="text-[11px] text-white/40">
                    PNG, JPG, WebP, or GIF · up to 10 MB · emailed, never stored
                  </span>
                </label>
              )}

              {imageError && (
                <p className="mt-2 text-[11px] text-rose-200">{imageError}</p>
              )}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="fr-name" className="block text-xs font-medium uppercase tracking-wider text-white/55 mb-2">
                Name {anonymous && <span className="normal-case text-white/35">(hidden)</span>}
              </label>
              <input
                id="fr-name"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                disabled={anonymous}
                required={!anonymous}
                maxLength={48}
                placeholder="Yusuf"
                className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 h-11 text-base sm:text-sm text-white placeholder:text-white/30 focus:border-gold-300/50 focus:outline-none focus:ring-2 focus:ring-gold-300/20 transition disabled:opacity-40"
              />
            </div>
            <div>
              <label htmlFor="fr-email" className="block text-xs font-medium uppercase tracking-wider text-white/55 mb-2">
                Email <span className="normal-case text-white/35">(optional)</span>
              </label>
              <input
                id="fr-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={anonymous}
                placeholder="If you'd like a reply"
                className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 h-11 text-base sm:text-sm text-white placeholder:text-white/30 focus:border-gold-300/50 focus:outline-none focus:ring-2 focus:ring-gold-300/20 transition disabled:opacity-40"
              />
            </div>
          </div>

          <label className="flex items-center gap-2.5 text-sm text-white/75 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={anonymous}
              onChange={(e) => setAnonymous(e.target.checked)}
              className="peer sr-only"
            />
            <span className="relative h-5 w-9 rounded-full bg-white/10 peer-checked:bg-gold-gradient transition-colors">
              <span
                className={cn(
                  "absolute top-0.5 left-0.5 h-4 w-4 rounded-full bg-white shadow transition-transform",
                  anonymous && "translate-x-4"
                )}
              />
            </span>
            Submit anonymously
          </label>

          {error && (
            <div className="rounded-xl border border-rose-400/30 bg-rose-400/10 px-4 py-3 text-sm text-rose-100">
              {error}
            </div>
          )}

          <div className="flex items-center gap-3 pt-1">
            <button
              type="submit"
              disabled={submitting || success}
              className={cn(
                "inline-flex items-center justify-center gap-2 rounded-xl h-11 px-5 text-sm font-semibold transition-all",
                "bg-gold-gradient text-ink-950 shadow-gold-glow hover:shadow-gold-glow-lg hover:brightness-110",
                "disabled:opacity-60 disabled:cursor-not-allowed"
              )}
            >
              {submitting ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : success ? (
                <Check className="h-4 w-4" />
              ) : (
                <Send className="h-4 w-4" />
              )}
              {success ? "Thank you" : submitting ? "Sending…" : "Submit"}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="text-sm text-white/55 hover:text-white transition"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
