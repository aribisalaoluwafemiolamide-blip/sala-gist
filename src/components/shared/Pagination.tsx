import Link from "next/link";

interface Props {
  page: number;
  totalPages: number;
  basePath: string;
  query?: Record<string, string | number | undefined>;
}

export function Pagination({ page, totalPages, basePath, query = {} }: Props) {
  if (totalPages <= 1) {
    return null;
  }

  function buildHref(targetPage: number) {
    const params = new URLSearchParams();
    Object.entries(query).forEach(([key, value]) => {
      if (value !== undefined && value !== "") {
        params.set(key, String(value));
      }
    });
    params.set("page", String(targetPage));
    return `${basePath}?${params.toString()}`;
  }

  const pages: number[] = [];
  for (let i = Math.max(1, page - 2); i <= Math.min(totalPages, page + 2); i += 1) {
    pages.push(i);
  }

  return (
    <nav className="mt-8 flex items-center justify-center gap-2">
      <Link
        href={buildHref(Math.max(1, page - 1))}
        className="rounded-full border border-slate-300 px-4 py-2 text-sm font-medium transition hover:border-brand-green hover:text-brand-green dark:border-slate-700"
      >
        Prev
      </Link>
      {pages.map((item) => (
        <Link
          key={item}
          href={buildHref(item)}
          className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
            item === page
              ? "bg-brand-green text-white"
              : "border border-slate-300 hover:border-brand-green hover:text-brand-green dark:border-slate-700"
          }`}
        >
          {item}
        </Link>
      ))}
      <Link
        href={buildHref(Math.min(totalPages, page + 1))}
        className="rounded-full border border-slate-300 px-4 py-2 text-sm font-medium transition hover:border-brand-green hover:text-brand-green dark:border-slate-700"
      >
        Next
      </Link>
    </nav>
  );
}
