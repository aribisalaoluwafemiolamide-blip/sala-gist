import Image from "next/image";
import Link from "next/link";
import { Eye } from "lucide-react";
import { NewsPost } from "@/lib/post-types";
import { formatDate, getCategoryName } from "@/lib/utils";

interface Props {
  post: NewsPost;
}

export function PostCard({ post }: Props) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card transition hover:-translate-y-1 dark:border-slate-800 dark:bg-slate-900">
      <Link href={`/post/${post.slug}`} className="block overflow-hidden">
        <Image
          src={post.coverImage || "https://images.unsplash.com/photo-1516321318423-f06f85e504b3"}
          alt={post.title}
          width={900}
          height={500}
          className="h-52 w-full object-cover transition duration-500 group-hover:scale-105"
          priority={false}
        />
      </Link>
      <div className="p-5">
        <div className="mb-3 flex items-center justify-between text-xs font-semibold uppercase tracking-wide">
          <span className="rounded-full bg-brand-soft px-3 py-1 text-brand-green">
            {getCategoryName(post.category)}
          </span>
          <span className="text-slate-500">{formatDate(post.publishedAt)}</span>
        </div>
        <Link
          href={`/post/${post.slug}`}
          className="line-clamp-2 text-lg font-bold text-slate-900 transition group-hover:text-brand-green dark:text-slate-100"
        >
          {post.title}
        </Link>
        <p className="mt-3 line-clamp-3 text-sm text-slate-600 dark:text-slate-300">{post.excerpt}</p>
        <div className="mt-4 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
          <span>{post.readTime}</span>
          <span className="inline-flex items-center gap-1">
            <Eye className="h-3.5 w-3.5" />
            {post.views.toLocaleString()}
          </span>
        </div>
      </div>
    </article>
  );
}
