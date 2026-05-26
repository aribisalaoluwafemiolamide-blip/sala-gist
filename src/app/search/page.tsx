import { Metadata } from "next";
import { SearchBar } from "@/components/shared/SearchBar";
import { PostCard } from "@/components/shared/PostCard";
import { Pagination } from "@/components/shared/Pagination";
import { getPaginatedPosts } from "@/lib/posts";

interface Props {
  searchParams: Promise<{ q?: string; page?: string }>;
}

export const metadata: Metadata = {
  title: "Search Education News",
  description: "Search the latest Nigerian education, exam, admission, and scholarship updates."
};

export default async function SearchPage({ searchParams }: Props) {
  const query = await searchParams;
  const q = query.q || "";
  const page = Number(query.page || "1");

  const data = await getPaginatedPosts({
    page,
    limit: 9,
    q: q || undefined
  });

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Search School Updates</h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
          Find news by institution name, exam type, scholarship, or admission keyword.
        </p>
        <div className="mt-4">
          <SearchBar initialQuery={q} />
        </div>
      </section>

      <p className="text-sm text-slate-500">
        {q ? (
          <>
            Showing results for <span className="font-semibold text-brand-green">{q}</span> (
            {data.total.toLocaleString()} matches)
          </>
        ) : (
          <>Showing latest posts ({data.total.toLocaleString()} available)</>
        )}
      </p>

      <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {data.posts.map((post) => (
          <PostCard key={post._id} post={post} />
        ))}
      </section>

      <Pagination page={data.page} totalPages={data.totalPages} basePath="/search" query={{ q }} />
    </div>
  );
}
