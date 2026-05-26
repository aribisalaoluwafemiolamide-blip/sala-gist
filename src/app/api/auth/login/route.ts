import { NextResponse } from "next/server";
import { z } from "zod";
import { comparePassword, signAdminToken, ADMIN_TOKEN_COOKIE } from "@/lib/auth";
import { getStore } from "@/lib/store";

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6)
});

export async function POST(request: Request) {
  try {
    const payload = loginSchema.parse(await request.json());

    const store = await getStore();
    const admin = store.admins.find((item) => item.email === payload.email.toLowerCase());
    if (!admin) {
      return NextResponse.json({ message: "Invalid email or password." }, { status: 401 });
    }

    const isValid = await comparePassword(payload.password, admin.passwordHash);
    if (!isValid) {
      return NextResponse.json({ message: "Invalid email or password." }, { status: 401 });
    }

    const token = signAdminToken({
      sub: String(admin._id),
      email: admin.email,
      name: admin.name,
      role: "admin"
    });

    const response = NextResponse.json({
      message: "Login successful.",
      admin: {
        id: admin._id,
        name: admin.name,
        email: admin.email
      }
    });

    response.cookies.set({
      name: ADMIN_TOKEN_COOKIE,
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7,
      path: "/"
    });

    return response;
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ message: error.flatten().fieldErrors }, { status: 400 });
    }

    return NextResponse.json({ message: "Failed to log in." }, { status: 500 });
  }
}
