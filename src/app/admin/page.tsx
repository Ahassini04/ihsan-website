import { notFound } from "next/navigation";
import { isAdmin } from "@/lib/admin-auth";
import { readAll } from "@/lib/feature-requests-store";
import { AdminApp } from "@/components/admin/AdminApp";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  if (!(await isAdmin())) notFound();

  const items = await readAll();
  return <AdminApp initialItems={items} />;
}
