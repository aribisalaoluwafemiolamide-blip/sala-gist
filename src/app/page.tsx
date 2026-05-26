import Link from "next/link";
import { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { FeaturedSlider } from "@/components/home/FeaturedSlider";
import { TrendingPosts } from "@/components/home/TrendingPosts";
import { NewsletterForm } from "@/components/shared/NewsletterForm";
import { PostCard } from "@/components/shared/PostCard";
import { AdBanner } from "@/components/shared/AdBanner";
import { CATEGORIES } from "@/lib/constants";
import { getCategoryStats, getHomePageData } from "@/lib/posts";

export const revalidate = 120;

export const metadata: Metadata = {
  title: "Latest School News, Admissions, and Scholarship Updates",
  description:
    "Read today’s latest Nigerian education headlines on JAMB, WAEC, NECO, admissions, and scholarship opportunities."
};

export default async function HomePage() {
  const [{ featuredPosts, trendingPosts, latestPosts }, categoryStats] = await Promise.all([
    getHomePageData(),
    getCategoryStats()
  ]);

  return (
    <div className="space-y-10">
      <section className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <FeaturedSlider posts={featuredPosts} />
        </div>
        <TrendingPosts posts={trendingPosts} />
      </section>

      <AdBanner label="Top Homepage Banner (970x90)" />

      <section>
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-2xl font-black text-slate-900 dark:text-slate-100">Latest School News</h2>
          <Link
            href="/search"
            className="inline-flex items-center gap-1 text-sm font-semibold text-brand-green hover:text-brand-accent"
          >
            Browse all <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {latestPosts.map((post) => (
            <PostCard key={post._id} post={post} />
          ))}
        </div>
      </section>

      <section className="grid gap-6 rounded-3xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 md:grid-cols-3">
        {categoryStats.length ? (
          categoryStats.map((item) => (
            <Link
              key={item.slug}
              href={`/category/${item.slug}`}
              className="rounded-2xl border border-slate-200 bg-slate-50 p-4 transition hover:border-brand-green hover:bg-brand-soft dark:border-slate-800 dark:bg-slate-950"
            >
              <h3 className="font-bold text-slate-900 dark:text-slate-100">{item.name}</h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                {CATEGORIES.find((cat) => cat.slug === item.slug)?.description}
              </p>
              <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-brand-green">
                {item.count} posts
              </p>
            </Link>
          ))
        ) : (
          <p className="text-sm text-slate-500">No categories available yet.</p>
        )}
      </section>

      <NewsletterForm />
    </div>
  );
}
