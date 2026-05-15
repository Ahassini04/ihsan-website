import { supabaseAdmin } from "./supabase";
import type {
  FeatureComment,
  FeatureLabel,
  FeatureRequest,
  FeatureStatus,
} from "./feature-requests";

type RequestRow = {
  id: string;
  title: string;
  body: string;
  label: string;
  status: string;
  username: string;
  email: string | null;
  anonymous: boolean;
  votes: number;
  created_at: string;
};

type CommentRow = {
  id: string;
  request_id: string;
  body: string;
  username: string;
  anonymous: boolean;
  is_admin: boolean;
  parent_id: string | null;
  created_at: string;
};

function toRequest(row: RequestRow, comments: FeatureComment[]): FeatureRequest {
  return {
    id: row.id,
    title: row.title,
    body: row.body,
    label: row.label as FeatureLabel,
    status: row.status as FeatureStatus,
    username: row.username,
    email: row.email ?? undefined,
    anonymous: row.anonymous,
    votes: row.votes,
    comments,
    createdAt: row.created_at,
  };
}

function toComment(row: CommentRow): FeatureComment {
  return {
    id: row.id,
    body: row.body,
    username: row.username,
    anonymous: row.anonymous,
    isAdmin: row.is_admin,
    createdAt: row.created_at,
    parentId: row.parent_id ?? undefined,
  };
}

export async function readAll(): Promise<FeatureRequest[]> {
  const db = supabaseAdmin();
  const [requests, comments] = await Promise.all([
    db
      .from("feature_requests")
      .select("*")
      .order("created_at", { ascending: false }),
    db.from("feature_comments").select("*").order("created_at", { ascending: true }),
  ]);

  if (requests.error) throw requests.error;
  if (comments.error) throw comments.error;

  const grouped = new Map<string, FeatureComment[]>();
  for (const c of (comments.data ?? []) as CommentRow[]) {
    const list = grouped.get(c.request_id) ?? [];
    list.push(toComment(c));
    grouped.set(c.request_id, list);
  }

  return ((requests.data ?? []) as RequestRow[]).map((r) =>
    toRequest(r, grouped.get(r.id) ?? [])
  );
}

export async function getById(id: string): Promise<FeatureRequest | null> {
  const db = supabaseAdmin();
  const [req, com] = await Promise.all([
    db.from("feature_requests").select("*").eq("id", id).maybeSingle(),
    db
      .from("feature_comments")
      .select("*")
      .eq("request_id", id)
      .order("created_at", { ascending: true }),
  ]);
  if (req.error) throw req.error;
  if (!req.data) return null;
  if (com.error) throw com.error;
  return toRequest(req.data as RequestRow, ((com.data ?? []) as CommentRow[]).map(toComment));
}

type CreateInput = Omit<
  FeatureRequest,
  "id" | "votes" | "createdAt" | "status" | "comments"
>;

export async function create(input: CreateInput): Promise<FeatureRequest> {
  const db = supabaseAdmin();
  const { data, error } = await db
    .from("feature_requests")
    .insert({
      title: input.title,
      body: input.body,
      label: input.label,
      status: "considering",
      username: input.username,
      email: input.email ?? null,
      anonymous: input.anonymous,
      votes: 1,
    })
    .select("*")
    .single();
  if (error || !data) throw error ?? new Error("Insert failed");
  return toRequest(data as RequestRow, []);
}

export async function incrementVote(
  id: string,
  delta: 1 | -1
): Promise<FeatureRequest | null> {
  const db = supabaseAdmin();
  const { data: current, error: readErr } = await db
    .from("feature_requests")
    .select("votes")
    .eq("id", id)
    .maybeSingle();
  if (readErr) throw readErr;
  if (!current) return null;
  const next = Math.max(0, (current.votes as number) + delta);
  const { error: updErr } = await db
    .from("feature_requests")
    .update({ votes: next })
    .eq("id", id);
  if (updErr) throw updErr;
  return getById(id);
}

type CommentInput = {
  body: string;
  username: string;
  anonymous: boolean;
  isAdmin?: boolean;
  parentId?: string;
};

export async function addComment(
  requestId: string,
  input: CommentInput
): Promise<{ item: FeatureRequest; comment: FeatureComment } | null> {
  const db = supabaseAdmin();
  const { data: existing, error: existErr } = await db
    .from("feature_requests")
    .select("id")
    .eq("id", requestId)
    .maybeSingle();
  if (existErr) throw existErr;
  if (!existing) return null;

  let displayName: string;
  if (input.isAdmin) displayName = "Ihsan";
  else if (input.anonymous) displayName = "Anonymous";
  else displayName = input.username;

  const { data: row, error: insErr } = await db
    .from("feature_comments")
    .insert({
      request_id: requestId,
      body: input.body,
      username: displayName,
      anonymous: input.isAdmin ? false : input.anonymous,
      is_admin: Boolean(input.isAdmin),
      parent_id: input.parentId ?? null,
    })
    .select("*")
    .single();
  if (insErr || !row) throw insErr ?? new Error("Comment insert failed");

  const item = await getById(requestId);
  if (!item) return null;
  return { item, comment: toComment(row as CommentRow) };
}

export async function updateStatus(
  id: string,
  status: FeatureStatus
): Promise<FeatureRequest | null> {
  const db = supabaseAdmin();
  const { error } = await db
    .from("feature_requests")
    .update({ status })
    .eq("id", id);
  if (error) throw error;
  return getById(id);
}

export async function deleteRequest(id: string): Promise<boolean> {
  const db = supabaseAdmin();
  const { error, count } = await db
    .from("feature_requests")
    .delete({ count: "exact" })
    .eq("id", id);
  if (error) throw error;
  return (count ?? 0) > 0;
}
