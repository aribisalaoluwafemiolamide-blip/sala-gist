import { NextResponse } from "next/server";
import { ADMIN_TOKEN_COOKIE } from "@/lib/auth";

export async function POST() {
  const response = NextResponse.json({ message: "Logged out successfully." });
  response.cookies.set({
    name: ADMIN_TOKEN_COOKIE,
    value: "",
    maxAge: 0,
    path: "/"
  });
  return response;
}
