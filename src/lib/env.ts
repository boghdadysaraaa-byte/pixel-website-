function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(
      `متغير البيئة "${name}" غير موجود. راجعي ملف .env.local أو إعدادات Vercel.`
    );
  }
  return value;
}

export const env = {
  get supabaseUrl() {
    return requireEnv("SUPABASE_URL");
  },
  get supabaseServiceRoleKey() {
    return requireEnv("SUPABASE_SERVICE_ROLE_KEY");
  },
  get sessionSecret() {
    return requireEnv("SESSION_SECRET");
  },
  get adminPassword() {
    return requireEnv("ADMIN_PASSWORD");
  },
  get whatsappNumber() {
    return process.env.WHATSAPP_NUMBER || "201000000000";
  },
};
