import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import crypto from "crypto";
import { getAdminFromRequest } from "@/lib/api";
import { getPaginatedPosts, isValidCategory } from "@/lib/posts";
import { estimateReadTime, makeSlug } from "@/lib/utils";
import { getStore, updateStore } from "@/lib/store";

const createPostSchema = z.object({
  title: z.string().min(10),
  excerpt: z.string().min(20).max(300),
  content: z.string().min(120),
  category: z.string().refine((value) => isValidCategory(value), {
    message: "Invalid category."
  }),
  tags: z.array(z.string()).default([]),
  coverImage: z.string().url().or(z.literal("")).default(""),
  author: z.string().min(2).default("SalaSchoolGist Team"),
  featured: z.boolean().default(false),
  trending: z.boolean().default(false),
  published: z.boolean().default(true),
  seoTitle: z.string().max(70).optional(),
  seoDescription: z.string().max(160).optional(),
  keywords: z.array(z.string()).default([])
});

async function buildUniqueSlug(title: string) {
  const baseSlug = makeSlug(title);
  let slug = baseSlug;
  let count = 1;
  const store = await getStore();

  while (store.posts.some((post) => post.slug === slug)) {
    slug = `${baseSlug}-${count}`;
    count += 1;
  }

  return slug;
}

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const data = await getPaginatedPosts({
      page: Number(searchParams.get("page") || 1),
      limit: Number(searchParams.get("limit") || 9),
      category: searchParams.get("category") || undefined,
      q: searchParams.get("q") || undefined,
      featured: searchParams.get("featured") === "true" ? true : undefined,
      trending: searchParams.get("trending") === "true" ? true : undefined
    });

    return NextResponse.json(data);
  } catch {
    return NextResponse.json({ message: "Unable to fetch posts." }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const admin = getAdminFromRequest(request);
    if (!admin) {
      return NextResponse.json({ message: "Unauthorized." }, { status: 401 });
    }

    const payload = createPostSchema.parse(await request.json());

    const slug = await buildUniqueSlug(payload.title);
    const readTime = estimateReadTime(payload.content);
    const id = crypto.randomUUID();
    const stamp = new Date().toISOString();

    await updateStore((store) => {
      store.posts.unshift({
        _id: id,
        ...payload,
        slug,
        readTime,
        seoTitle: payload.seoTitle || payload.title,
        seoDescription: payload.seoDescription || payload.excerpt,
        views: 0,
        publishedAt: stamp,
        createdAt: stamp,
        updatedAt: stamp
      });
    });

    return NextResponse.json(
      {
        message: "Post created successfully.",
        post: {
          id,
          slug
        }
      },
      { status: 201 }
    );
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ message: error.flatten().fieldErrors }, { status: 400 });
    }

    return NextResponse.json({ message: "Unable to create post." }, { status: 500 });
  }
}
