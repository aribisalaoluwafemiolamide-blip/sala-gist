import { NextRequest } from "next/server";
import { ADMIN_TOKEN_COOKIE, verifyAdminToken } from "@/lib/auth";

export function getAdminFromRequest(request: NextRequest) {
  const token = request.cookies.get(ADMIN_TOKEN_COOKIE)?.value;
  if (!token) {
    return null;
  }

  return verifyAdminToken(token);
}
