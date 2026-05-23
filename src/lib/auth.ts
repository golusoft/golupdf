import { SignJWT, jwtVerify } from "jose";

const ADMIN_COOKIE = "golupdf_admin";

function secret() {
  const s = process.env.ADMIN_JWT_SECRET || "fallback-secret-change-me-in-production-please";
  return new TextEncoder().encode(s);
}

export async function signAdminJwt(email: string): Promise<string> {
  return await new SignJWT({ email, role: "admin" })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("12h")
    .setIssuer("golupdf")
    .sign(secret());
}

export async function verifyAdminJwt(token: string | undefined | null): Promise<{ email: string } | null> {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secret(), { issuer: "golupdf" });
    if (payload.role !== "admin") return null;
    return { email: String(payload.email) };
  } catch {
    return null;
  }
}

export const ADMIN_COOKIE_NAME = ADMIN_COOKIE;
