import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { env } from "@/lib/env";

let cachedClient: SupabaseClient | null = null;

/**
 * سيرفر فقط: بيستخدم الـ service role key عشان يتخطى RLS.
 * ممنوع استيراده في أي "use client" component.
 */
export function getSupabaseAdmin(): SupabaseClient {
  if (cachedClient) return cachedClient;
  cachedClient = createClient(env.supabaseUrl, env.supabaseServiceRoleKey, {
    auth: { persistSession: false },
  });
  return cachedClient;
}

export const PORTFOLIO_BUCKET = "portfolio";
export const PROTECTED_BUCKET = "protected";

export async function createSignedUrl(
  bucket: string,
  path: string,
  expiresInSeconds = 300
): Promise<string | null> {
  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase.storage
    .from(bucket)
    .createSignedUrl(path, expiresInSeconds);
  if (error || !data) return null;
  return data.signedUrl;
}

export function getPublicUrl(bucket: string, path: string): string {
  const supabase = getSupabaseAdmin();
  const { data } = supabase.storage.from(bucket).getPublicUrl(path);
  return data.publicUrl;
}
