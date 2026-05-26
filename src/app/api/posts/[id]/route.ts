import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getAdminFromRequest } from "@/lib/api";
import { getStore, updateStore } from "@/lib/store";
import { isValidCategory } from "@/lib/posts";
import { estimateReadTime, makeSlug } from "@/lib/utils";

const updatePostSchema = z.object({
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

async function buildUniqueSlug(title: string, currentId: string) {
  const baseSlug = makeSlug(title);
  let slug = baseSlug;
  let count = 1;
  const store = await getStore();

  while (store.posts.some((post) => post.slug === slug && post._id !== currentId)) {
    slug = `${baseSlug}-${count}`;
    count += 1;
  }

  return slug;
}

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(request: NextRequest, context: RouteContext) {
  const admin = getAdminFromRequest(request);
  if (!admin) {
    return NextResponse.json({ message: "Unauthorized." }, { status: 401 });
  }

  try {
    const store = await getStore();
    const { id } = await context.params;
    const post = store.posts.find((item) => item._id === id);

    if (!post) {
      return NextResponse.json({ message: "Post not found." }, { status: 404 });
    }

    return NextResponse.json({ post });
  } catch {
    return NextResponse.json({ message: "Unable to fetch post." }, { status: 500 });
  }
}

export async function PUT(request: NextRequest, context: RouteContext) {
  const admin = getAdminFromRequest(request);
  if (!admin) {
    return NextResponse.json({ message: "Unauthorized." }, { status: 401 });
  }

  try {
    const payload = updatePostSchema.parse(await request.json());
    const { id } = await context.params;
    const slug = await buildUniqueSlug(payload.title, id);
    const stamp = new Date().toISOString();
    let found = false;

    await updateStore((store) => {
      const idx = store.posts.findIndex((post) => post._id === id);
      if (idx === -1) {
        return;
      }
      found = true;
      const current = store.posts[idx];
      store.posts[idx] = {
        ...current,
        ...payload,
        slug,
        readTime: estimateReadTime(payload.content),
        seoTitle: payload.seoTitle || payload.title,
        seoDescription: payload.seoDescription || payload.excerpt,
        updatedAt: stamp
      };
    });

    if (!found) {
      return NextResponse.json({ message: "Post not found." }, { status: 404 });
    }

    return NextResponse.json({
      message: "Post updated successfully.",
      post: { id, slug }
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ message: error.flatten().fieldErrors }, { status: 400 });
    }

    return NextResponse.json({ message: "Unable to update post." }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest, context: RouteContext) {
  const admin = getAdminFromRequest(request);
  if (!admin) {
    return NextResponse.json({ message: "Unauthorized." }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    let deleted = false;

    await updateStore((store) => {
      const before = store.posts.length;
      store.posts = store.posts.filter((post) => post._id !== id);
      store.comments = store.comments.filter((comment) => comment.postId !== id);
      deleted = before !== store.posts.length;
    });

    if (!deleted) {
      return NextResponse.json({ message: "Post not found." }, { status: 404 });
    }

    return NextResponse.json({ message: "Post deleted successfully." });
  } catch {
    return NextResponse.json({ message: "Unable to delete post." }, { status: 500 });
  }
}
