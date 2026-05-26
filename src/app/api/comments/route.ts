import { NextResponse } from "next/server";
import { z } from "zod";
import crypto from "crypto";
import { getStore, updateStore } from "@/lib/store";

const commentSchema = z.object({
  postId: z.string().min(1),
  name: z.string().min(2).max(80),
  email: z.string().email().optional().or(z.literal("")),
  content: z.string().min(8).max(1200)
});

export async function POST(request: Request) {
  try {
    const payload = commentSchema.parse(await request.json());
    const store = await getStore();
    const post = store.posts.find((item) => item._id === payload.postId && item.published);
    if (!post) {
      return NextResponse.json({ message: "Post not found." }, { status: 404 });
    }

    const stamp = new Date().toISOString();
    const commentId = crypto.randomUUID();

    await updateStore((current) => {
      current.comments.unshift({
        _id: commentId,
        postId: payload.postId,
        name: payload.name,
        email: payload.email || "",
        content: payload.content,
        isApproved: true,
        createdAt: stamp,
        updatedAt: stamp
      });
    });

    return NextResponse.json(
      {
        message: "Comment submitted successfully.",
        comment: {
          id: commentId,
          name: payload.name,
          content: payload.content,
          createdAt: stamp
        }
      },
      { status: 201 }
    );
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ message: error.flatten().fieldErrors }, { status: 400 });
    }

    return NextResponse.json({ message: "Unable to submit comment." }, { status: 500 });
  }
}
