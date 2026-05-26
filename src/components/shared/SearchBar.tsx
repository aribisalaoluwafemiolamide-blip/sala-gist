"use client";

import { Search } from "lucide-react";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

interface Props {
  initialQuery?: string;
  compact?: boolean;
}

export function SearchBar({ initialQuery = "", compact = false }: Props) {
  const [query, setQuery] = useState(initialQuery);
  const router = useRouter();

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!query.trim()) {
      router.push("/");
      return;
    }
    router.push(`/search?q=${encodeURIComponent(query.trim())}`);
  }

  return (
    <form onSubmit={onSubmit} className="relative w-full">
      <input
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search school updates..."
        className={`w-full rounded-full border border-slate-300 bg-white px-4 py-2 pr-11 text-sm outline-none transition placeholder:text-slate-400 focus:border-brand-accent dark:border-slate-700 dark:bg-slate-900 ${
          compact ? "h-9" : "h-11"
        }`}
      />
      <button
        type="submit"
        className="absolute right-2 top-1/2 inline-flex -translate-y-1/2 items-center justify-center rounded-full bg-brand-green p-2 text-white transition hover:bg-brand-accent"
      >
        <Search className="h-4 w-4" />
      </button>
    </form>
  );
}
