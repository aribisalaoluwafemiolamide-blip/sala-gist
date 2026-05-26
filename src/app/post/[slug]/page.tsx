import Image from "next/image";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { AdBanner } from "@/components/shared/AdBanner";
import { WhatsAppShareButton } from "@/components/post/WhatsAppShareButton";
import { CommentSection } from "@/components/post/CommentSection";
import { RelatedPosts } from "@/components/post/RelatedPosts";
import { absoluteUrl, formatDate, getCategoryName } from "@/lib/utils";
import { getPostBySlug, getRelatedPosts } from "@/lib/posts";
import { getStore } from "@/lib/store";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) {
    return {
      title: "Post not found"
    };
  }

  return {
    title: post.seoTitle || post.title,
    description: post.seoDescription || post.excerpt,
    keywords: post.keywords,
    alternates: {
      canonical: `/post/${post.slug}`
    },
    openGraph: {
      title: post.seoTitle || post.title,
      description: post.seoDescription || post.excerpt,
      url: `/post/${post.slug}`,
      type: "article",
      images: post.coverImage ? [{ url: post.coverImage }] : undefined
    }
  };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPostBySlug(slug, true);
  if (!post) {
    notFound();
  }

  const relatedPosts = await getRelatedPosts({
    category: post.category,
    excludeSlug: post.slug,
    limit: 3
  });

  const store = await getStore();
  const comments = store.comments
    .filter((comment) => comment.postId === post._id && comment.isApproved)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: post.title,
    image: [post.coverImage],
    datePublished: post.publishedAt,
    dateModified: post.updatedAt || post.publishedAt,
    author: {
      "@type": "Person",
      name: post.author
    },
    publisher: {
      "@type": "Organization",
      name: "SalaSchoolGist",
      logo: {
        "@type": "ImageObject",
        url: absoluteUrl("/sala-logo.png")
      }
    },
    description: post.excerpt,
    mainEntityOfPage: absoluteUrl(`/post/${post.slug}`)
  };

  return (
    <article className="space-y-8">
      <header className="rounded-3xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 md:p-10">
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-brand-green">
          {getCategoryName(post.category)}
        </p>
        <h1 className="mt-3 font-serif text-3xl font-black leading-tight text-slate-900 dark:text-slate-100 md:text-5xl">
          {post.title}
        </h1>
        <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-slate-500">
          <span>By {post.author}</span>
          <span>{formatDate(post.publishedAt)}</span>
          <span>{post.readTime}</span>
          <span>{post.views.toLocaleString()} views</span>
        </div>
        <div className="mt-5">
          <WhatsAppShareButton title={post.title} url={absoluteUrl(`/post/${post.slug}`)} />
        </div>
      </header>

      {post.coverImage && (
        <div className="overflow-hidden rounded-3xl">
          <Image
            src={post.coverImage}
            alt={post.title}
            width={1400}
            height={800}
            className="h-[240px] w-full object-cover md:h-[480px]"
            priority
          />
        </div>
      )}

      <AdBanner label="Article inline ad slot (responsive)" />

      <section
        className="content-prose rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 md:p-10"
        dangerouslySetInnerHTML={{ __html: post.content || "" }}
      />

      <AdBanner label="Article bottom ad slot (970x250)" />

      <CommentSection
        postId={post._id}
        initialComments={comments.map((comment) => ({
          id: comment._id,
          name: comment.name,
          content: comment.content,
          createdAt: comment.createdAt
        }))}
      />

      <RelatedPosts posts={relatedPosts} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </article>
  );
}
