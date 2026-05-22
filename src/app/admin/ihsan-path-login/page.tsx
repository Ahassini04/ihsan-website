import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/admin-auth";
import { AdminLoginForm } from "@/components/admin/AdminLoginForm";

export const dynamic = "force-dynamic";

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

function safeNext(value: string | string[] | undefined): string {
  const raw = Array.isArray(value) ? value[0] : value;
  if (!raw || !raw.startsWith("/") || raw.startsWith("//")) return "/admin";
  return raw;
}

export default async function AdminLoginPage({
  searchParams,
}: {
  readonly searchParams: SearchParams;
}) {
  const params = await searchParams;
  const next = safeNext(params.next);
  if (await isAdmin()) redirect(next);

  return (
    <main className="relative min-h-screen flex items-center justify-center px-6 py-20">
      <div className="w-full max-w-sm">
        <div className="text-center mb-6">
          <h1 className="text-3xl font-semibold text-white tracking-tight">
            <span className="bg-gold-gradient bg-clip-text text-transparent">
              Ihsan
            </span>{" "}
            Admin
          </h1>
          <p className="mt-2 text-sm text-white/55">
            Enter the password to manage feature requests.
          </p>
        </div>
        <AdminLoginForm />
      </div>
    </main>
  );
}
