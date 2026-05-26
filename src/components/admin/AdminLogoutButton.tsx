"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function AdminLogoutButton() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function logout() {
    setLoading(true);
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <button
      type="button"
      onClick={logout}
      disabled={loading}
      className="rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold transition hover:border-brand-green hover:text-brand-green dark:border-slate-700"
    >
      {loading ? "Signing out..." : "Logout"}
    </button>
  );
}
