import { NextResponse } from "next/server";
import { z } from "zod";
import crypto from "crypto";
import { updateStore } from "@/lib/store";

const schema = z.object({
  email: z.string().email()
});

export async function POST(request: Request) {
  try {
    const payload = schema.parse(await request.json());
    const email = payload.email.toLowerCase();
    const stamp = new Date().toISOString();

    await updateStore((store) => {
      const exists = store.subscribers.some((item) => item.email === email);
      if (!exists) {
        store.subscribers.unshift({
          _id: crypto.randomUUID(),
          email,
          source: "website",
          createdAt: stamp,
          updatedAt: stamp
        });
      }
    });

    return NextResponse.json({ message: "Subscribed successfully." }, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ message: "Invalid email address." }, { status: 400 });
    }

    return NextResponse.json({ message: "Unable to subscribe at this time." }, { status: 500 });
  }
}
