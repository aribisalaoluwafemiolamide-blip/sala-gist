"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

interface Props {
  id: string;
}

export function AdminPostActions({ id }: Props) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function removePost() {
    if (!window.confirm("Delete this post permanently?")) {
      return;
    }
    setLoading(true);
    await fetch(`/api/posts/${id}`, { method: "DELETE" });
    router.refresh();
  }

  return (
    <div className="flex items-center gap-2">
      <Link
        href={`/admin/posts/${id}/edit`}
        className="rounded-full border border-slate-300 px-3 py-1 text-xs font-semibold hover:border-brand-green hover:text-brand-green dark:border-slate-700"
      >
        Edit
      </Link>
      <button
        type="button"
        onClick={removePost}
        disabled={loading}
        className="rounded-full border border-red-300 px-3 py-1 text-xs font-semibold text-red-600 hover:bg-red-50 dark:border-red-900 dark:hover:bg-red-950/30"
      >
        {loading ? "Deleting..." : "Delete"}
      </button>
    </div>
  );
}
