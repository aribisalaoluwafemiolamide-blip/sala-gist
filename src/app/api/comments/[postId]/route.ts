import { NextResponse } from "next/server";
import { getStore } from "@/lib/store";

interface RouteContext {
  params: Promise<{ postId: string }>;
}

export async function GET(_: Request, context: RouteContext) {
  try {
    const store = await getStore();
    const { postId } = await context.params;

    const comments = store.comments
      .filter((comment) => comment.postId === postId && comment.isApproved)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

    return NextResponse.json({
      comments: comments.map((comment) => ({
        id: comment._id,
        name: comment.name,
        content: comment.content,
        createdAt: comment.createdAt
      }))
    });
  } catch {
    return NextResponse.json({ message: "Unable to fetch comments." }, { status: 500 });
  }
}
