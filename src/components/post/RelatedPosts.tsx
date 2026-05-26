import { NewsPost } from "@/lib/post-types";
import { PostCard } from "@/components/shared/PostCard";

interface Props {
  posts: NewsPost[];
}

export function RelatedPosts({ posts }: Props) {
  if (!posts.length) {
    return null;
  }

  return (
    <section className="mt-10">
      <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Related Posts</h3>
      <div className="mt-5 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <PostCard key={post._id} post={post} />
        ))}
      </div>
    </section>
  );
}
