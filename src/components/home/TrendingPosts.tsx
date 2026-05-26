import Link from "next/link";
import { NewsPost } from "@/lib/post-types";
import { formatDate, getCategoryName } from "@/lib/utils";

interface Props {
  posts: NewsPost[];
}

export function TrendingPosts({ posts }: Props) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
      <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">Trending Updates</h3>
      <div className="mt-4 space-y-4">
        {posts.map((post, index) => (
          <article key={post._id} className="border-b border-slate-100 pb-4 last:border-b-0 last:pb-0 dark:border-slate-800">
            <p className="text-xs font-bold uppercase tracking-wide text-brand-green">
              #{index + 1} {getCategoryName(post.category)}
            </p>
            <Link
              href={`/post/${post.slug}`}
              className="mt-1 block text-sm font-semibold text-slate-800 hover:text-brand-green dark:text-slate-100"
            >
              {post.title}
            </Link>
            <p className="mt-1 text-xs text-slate-500">{formatDate(post.publishedAt)}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
