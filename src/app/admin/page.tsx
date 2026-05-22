import { notFound, redirect } from "next/navigation";
import { isAdmin } from "@/lib/admin-auth";
import { readAll } from "@/lib/feature-requests-store";
import { AdminApp } from "@/components/admin/AdminApp";

export const dynamic = "force-dynamic";

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

function firstParam(value: string | string[] | undefined): string | undefined {
  if (Array.isArray(value)) return value[0];
  return value;
}

export default async function AdminPage({
  searchParams,
}: {
  readonly searchParams: SearchParams;
}) {
  if (!(await isAdmin())) {
    // Only email deep-links (carry ?highlight=…) reveal the login page —
    // bare /admin still 404s so the URL stays unlisted to random visitors.
    const params = await searchParams;
    const highlight = firstParam(params.highlight);
    if (!highlight) notFound();
    const next = `/admin?highlight=${encodeURIComponent(highlight)}`;
    redirect(`/admin/ihsan-path-login?next=${encodeURIComponent(next)}`);
  }

  const items = await readAll();
  return <AdminApp initialItems={items} />;
}
