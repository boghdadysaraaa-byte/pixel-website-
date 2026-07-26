import "server-only";
import { cookies } from "next/headers";
import { env } from "@/lib/env";

const ADMIN_COOKIE = "pixel_admin_session";
const CLIENT_COOKIE = "pixel_client_session";
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7; // أسبوع

const encoder = new TextEncoder();

async function hmac(secret: string, data: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const signature = await crypto.subtle.sign("HMAC", key, encoder.encode(data));
  return Buffer.from(signature).toString("hex");
}

export function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let mismatch = 0;
  for (let i = 0; i < a.length; i++) {
    mismatch |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return mismatch === 0;
}

async function createToken(payload: string): Promise<string> {
  const expires = Date.now() + SESSION_TTL_SECONDS * 1000;
  const body = `${payload}.${expires}`;
  const signature = await hmac(env.sessionSecret, body);
  return `${body}.${signature}`;
}

async function verifyToken(token: string | undefined): Promise<string | null> {
  if (!token) return null;
  const parts = token.split(".");
  if (parts.length !== 3) return null;
  const [payload, expires, signature] = parts;
  const expectedSignature = await hmac(env.sessionSecret, `${payload}.${expires}`);
  if (!timingSafeEqual(expectedSignature, signature)) return null;
  if (Date.now() > Number(expires)) return null;
  return payload;
}

function cookieOptions(maxAge: number) {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/",
    maxAge,
  };
}

export async function createAdminSession() {
  const token = await createToken("admin");
  const store = await cookies();
  store.set(ADMIN_COOKIE, token, cookieOptions(SESSION_TTL_SECONDS));
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const store = await cookies();
  const payload = await verifyToken(store.get(ADMIN_COOKIE)?.value);
  return payload === "admin";
}

export async function destroyAdminSession() {
  const store = await cookies();
  store.delete(ADMIN_COOKIE);
}

export async function createClientSession(clientId: string) {
  const token = await createToken(clientId);
  const store = await cookies();
  store.set(CLIENT_COOKIE, token, cookieOptions(SESSION_TTL_SECONDS));
}

export async function getAuthenticatedClientId(): Promise<string | null> {
  const store = await cookies();
  return verifyToken(store.get(CLIENT_COOKIE)?.value);
}

export async function destroyClientSession() {
  const store = await cookies();
  store.delete(CLIENT_COOKIE);
}
