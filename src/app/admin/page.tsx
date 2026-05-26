import Link from "next/link";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { getStore } from "@/lib/store";
import { formatDate, getCategoryName } from "@/lib/utils";
import { AdminLogoutButton } from "@/components/admin/AdminLogoutButton";
import { AdminPostActions } from "@/components/admin/AdminPostActions";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  const store = await getStore();
  const posts = [...store.posts]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 20);
  const totalPosts = store.posts.length;
  const totalComments = store.comments.length;
  const totalSubscribers = store.subscribers.length;
  const trendingPosts = store.posts.filter((post) => post.trending).length;

  return (
    <div className="space-y-6">
      <section className="flex flex-col gap-4 rounded-3xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-green">
            Admin Dashboard
          </p>
          <h1 className="mt-2 text-3xl font-black text-slate-900 dark:text-slate-100">
            Welcome back, {session.name}
          </h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
            Manage posts, track engagement, and publish verified education updates.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href="/admin/posts/new"
            className="rounded-full bg-brand-green px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-accent"
          >
            New Post
          </Link>
          <AdminLogoutButton />
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total Posts" value={totalPosts} />
        <StatCard label="Trending Posts" value={trendingPosts} />
        <StatCard label="Comments" value={totalComments} />
        <StatCard label="Subscribers" value={totalSubscribers} />
      </section>

      <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="border-b border-slate-200 p-4 dark:border-slate-800">
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">Recent Posts</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px]">
            <thead>
              <tr className="border-b border-slate-200 text-left text-xs uppercase tracking-wide text-slate-500 dark:border-slate-800">
                <th className="px-4 py-3">Title</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Views</th>
                <th className="px-4 py-3">Published</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {posts.map((post) => (
                <tr key={post._id} className="border-b border-slate-100 dark:border-slate-800">
                  <td className="px-4 py-3">
                    <Link
                      href={`/post/${post.slug}`}
                      target="_blank"
                      className="font-semibold text-slate-900 hover:text-brand-green dark:text-slate-100"
                    >
                      {post.title}
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-sm text-slate-600 dark:text-slate-300">
                    {getCategoryName(post.category)}
                  </td>
                  <td className="px-4 py-3 text-sm">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        post.published
                          ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-200"
                          : "bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                      }`}
                    >
                      {post.published ? "Published" : "Draft"}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-slate-600 dark:text-slate-300">{post.views}</td>
                  <td className="px-4 py-3 text-sm text-slate-600 dark:text-slate-300">
                    {post.publishedAt ? formatDate(post.publishedAt) : "-"}
                  </td>
                  <td className="px-4 py-3">
                    <AdminPostActions id={post._id} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: number }) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{label}</p>
      <p className="mt-1 text-3xl font-black text-brand-green">{value.toLocaleString()}</p>
    </article>
  );
}
