import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";

export const ADMIN_TOKEN_COOKIE = "salaschoolgist_admin_token";

const JWT_SECRET = process.env.JWT_SECRET || "please-change-me";
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || "7d";

export interface AdminTokenPayload {
  sub: string;
  email: string;
  name: string;
  role: "admin";
}

export function signAdminToken(payload: AdminTokenPayload) {
  return jwt.sign(payload, JWT_SECRET, {
    expiresIn: JWT_EXPIRES_IN
  });
}

export function verifyAdminToken(token: string): AdminTokenPayload | null {
  try {
    return jwt.verify(token, JWT_SECRET) as AdminTokenPayload;
  } catch {
    return null;
  }
}

export async function getAdminSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_TOKEN_COOKIE)?.value;

  if (!token) {
    return null;
  }

  return verifyAdminToken(token);
}

export async function hashPassword(raw: string) {
  return bcrypt.hash(raw, 12);
}

export async function comparePassword(raw: string, hash: string) {
  return bcrypt.compare(raw, hash);
}
