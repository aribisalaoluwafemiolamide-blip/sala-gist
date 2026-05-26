"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { NewsPost } from "@/lib/post-types";
import { formatDate, getCategoryName } from "@/lib/utils";

interface Props {
  posts: NewsPost[];
}

export function FeaturedSlider({ posts }: Props) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (posts.length <= 1) {
      return undefined;
    }
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % posts.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [posts.length]);

  if (!posts.length) {
    return null;
  }

  const current = posts[index];

  return (
    <section className="relative overflow-hidden rounded-3xl bg-brand-dark text-white">
      <div className="absolute inset-0">
        <Image
          src={current.coverImage}
          alt={current.title}
          width={1280}
          height={720}
          className="h-full w-full object-cover opacity-30"
        />
      </div>
      <div className="relative z-10 p-6 md:p-10">
        <p className="inline-flex rounded-full bg-white/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider">
          Featured • {getCategoryName(current.category)}
        </p>
        <h2 className="mt-4 max-w-3xl text-2xl font-black leading-tight md:text-4xl">
          <Link href={`/post/${current.slug}`} className="hover:text-green-200">
            {current.title}
          </Link>
        </h2>
        <p className="mt-4 max-w-2xl text-sm text-green-50 md:text-base">{current.excerpt}</p>
        <div className="mt-5 flex items-center gap-4 text-xs text-green-100 md:text-sm">
          <span>{current.readTime}</span>
          <span>{formatDate(current.publishedAt)}</span>
        </div>

        {posts.length > 1 && (
          <div className="mt-8 flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIndex((prev) => (prev - 1 + posts.length) % posts.length)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/50 bg-white/10 hover:bg-white/20"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setIndex((prev) => (prev + 1) % posts.length)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/50 bg-white/10 hover:bg-white/20"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
            <div className="ml-2 flex gap-2">
              {posts.map((post, marker) => (
                <button
                  key={post._id}
                  type="button"
                  onClick={() => setIndex(marker)}
                  className={`h-2.5 w-2.5 rounded-full transition ${
                    marker === index ? "bg-white" : "bg-white/40"
                  }`}
                  aria-label={`Go to slide ${marker + 1}`}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
