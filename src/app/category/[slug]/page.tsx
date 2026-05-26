import { Metadata } from "next";
import { notFound } from "next/navigation";
import { Pagination } from "@/components/shared/Pagination";
import { PostCard } from "@/components/shared/PostCard";
import { AdBanner } from "@/components/shared/AdBanner";
import { CATEGORIES } from "@/lib/constants";
import { getPaginatedPosts } from "@/lib/posts";

interface Props {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ page?: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = CATEGORIES.find((item) => item.slug === slug);
  if (!category) {
    return { title: "Category not found" };
  }

  return {
    title: `${category.name} Updates`,
    description: category.description
  };
}

export default async function CategoryPage({ params, searchParams }: Props) {
  const [{ slug }, query] = await Promise.all([params, searchParams]);
  const category = CATEGORIES.find((item) => item.slug === slug);

  if (!category) {
    notFound();
  }

  const page = Number(query.page || "1");
  const data = await getPaginatedPosts({
    page,
    limit: 9,
    category: slug
  });

  return (
    <div>
      <section className="rounded-3xl bg-hero-mesh p-6 md:p-10">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-green">
          Category
        </p>
        <h1 className="mt-3 text-3xl font-black text-slate-900 dark:text-slate-100">
          {category.name}
        </h1>
        <p className="mt-3 max-w-3xl text-slate-700 dark:text-slate-300">{category.description}</p>
      </section>

      <AdBanner className="mt-6" label={`${category.name} category ad slot (728x90)`} />

      <section className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {data.posts.map((post) => (
          <PostCard key={post._id} post={post} />
        ))}
      </section>

      <Pagination page={data.page} totalPages={data.totalPages} basePath={`/category/${slug}`} />
    </div>
  );
}
