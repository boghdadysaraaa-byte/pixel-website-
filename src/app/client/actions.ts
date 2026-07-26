"use server";

import { redirect } from "next/navigation";
import { getSupabaseAdmin } from "@/lib/supabase";
import { createClientSession, destroyClientSession } from "@/lib/session";

export async function loginClientAction(formData: FormData) {
  const code = String(formData.get("code") || "").trim();
  if (!code) {
    redirect("/client?error=invalid");
  }

  let clientId: string | null = null;
  try {
    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase
      .from("clients")
      .select("id")
      .eq("access_code", code)
      .maybeSingle();
    if (error) throw error;
    clientId = data?.id ?? null;
  } catch {
    redirect("/client?error=config");
  }

  if (!clientId) {
    redirect("/client?error=invalid");
  }

  await createClientSession(clientId);
  redirect("/client/dashboard");
}

export async function logoutClientAction() {
  await destroyClientSession();
  redirect("/client");
}
