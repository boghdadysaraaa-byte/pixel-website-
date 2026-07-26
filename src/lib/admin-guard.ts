import "server-only";
import { isAdminAuthenticated } from "@/lib/session";

/** لازم تتنادى في أول أي Server Action خاص بالأدمن. */
export async function requireAdmin(): Promise<void> {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    throw new Error("غير مصرح لك — سجّلي الدخول كأدمن أولاً.");
  }
}
