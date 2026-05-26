import { NextRequest, NextResponse } from "next/server";
import { ensureStoreInitialized, getStore } from "@/lib/store";

export async function POST(request: NextRequest) {
  const token = request.headers.get("x-seed-token");
  const expectedToken = process.env.JWT_SECRET;

  if (!expectedToken || token !== expectedToken) {
    return NextResponse.json({ message: "Unauthorized seed request." }, { status: 401 });
  }

  try {
    await ensureStoreInitialized();
    const store = await getStore();

    return NextResponse.json({
      message: "Seed completed successfully.",
      posts: store.posts.length,
      comments: store.comments.length,
      subscribers: store.subscribers.length,
      defaultAdmin: store.admins[0]?.email
    });
  } catch {
    return NextResponse.json({ message: "Seed failed." }, { status: 500 });
  }
}
