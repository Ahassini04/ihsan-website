import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/admin-auth";
import { AdminLoginForm } from "@/components/admin/AdminLoginForm";

export const dynamic = "force-dynamic";

export default async function AdminLoginPage() {
  if (await isAdmin()) redirect("/admin");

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
