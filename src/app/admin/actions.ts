"use server";

import { randomUUID } from "node:crypto";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { env } from "@/lib/env";
import { getSupabaseAdmin, PORTFOLIO_BUCKET, PROTECTED_BUCKET } from "@/lib/supabase";
import { createAdminSession, destroyAdminSession, timingSafeEqual } from "@/lib/session";
import { generateAccessCode, safeFileName } from "@/lib/codes";
import { requireAdmin } from "@/lib/admin-guard";
import type { PaymentStatus, PortfolioKind, PreviewKind } from "@/lib/types";

export async function loginAdminAction(formData: FormData) {
  const password = String(formData.get("password") || "");
  if (!password || !timingSafeEqual(password, env.adminPassword)) {
    redirect("/admin?error=1");
  }
  await createAdminSession();
  redirect("/admin/dashboard");
}

export async function logoutAdminAction() {
  await destroyAdminSession();
  redirect("/admin");
}

// ---------- البورتفوليو العام ----------

export async function addPortfolioItemAction(formData: FormData) {
  await requireAdmin();
  const supabase = getSupabaseAdmin();

  const title = String(formData.get("title") || "").trim();
  const kind = String(formData.get("kind") || "video") as PortfolioKind;
  const description = String(formData.get("description") || "").trim();
  const cover = formData.get("cover");

  if (!title) return;

  let coverPath: string | null = null;
  if (cover instanceof File && cover.size > 0) {
    coverPath = `items/${randomUUID()}-${safeFileName(cover.name)}`;
    const { error } = await supabase.storage
      .from(PORTFOLIO_BUCKET)
      .upload(coverPath, cover, { contentType: cover.type, upsert: false });
    if (error) throw new Error(`فشل رفع الصورة: ${error.message}`);
  }

  const { error } = await supabase.from("portfolio_items").insert({
    title,
    kind,
    description,
    cover_path: coverPath,
    sort_order: Date.now(),
  });
  if (error) throw new Error(`فشل حفظ العمل: ${error.message}`);

  revalidatePath("/admin/dashboard");
  revalidatePath("/");
}

export async function deletePortfolioItemAction(formData: FormData) {
  await requireAdmin();
  const supabase = getSupabaseAdmin();
  const id = String(formData.get("id") || "");
  if (!id) return;

  const { data: item } = await supabase
    .from("portfolio_items")
    .select("cover_path")
    .eq("id", id)
    .maybeSingle();

  if (item?.cover_path) {
    await supabase.storage.from(PORTFOLIO_BUCKET).remove([item.cover_path]);
  }
  await supabase.from("portfolio_items").delete().eq("id", id);

  revalidatePath("/admin/dashboard");
  revalidatePath("/");
}

// ---------- عملاء / مشاريع ----------

export async function addClientAction(formData: FormData) {
  await requireAdmin();
  const supabase = getSupabaseAdmin();

  const projectName = String(formData.get("project_name") || "").trim();
  const previewKind = String(formData.get("preview_kind") || "video") as PreviewKind;
  const rawCode = String(formData.get("access_code") || "").trim();
  const accessCode = rawCode || generateAccessCode();
  const previewFile = formData.get("preview_file");

  if (!projectName) return;

  const clientId = randomUUID();
  let previewPath: string | null = null;

  if (previewFile instanceof File && previewFile.size > 0) {
    previewPath = `clients/${clientId}/preview-${safeFileName(previewFile.name)}`;
    const { error } = await supabase.storage
      .from(PROTECTED_BUCKET)
      .upload(previewPath, previewFile, { contentType: previewFile.type, upsert: true });
    if (error) throw new Error(`فشل رفع المعاينة: ${error.message}`);
  }

  const { error } = await supabase.from("clients").insert({
    id: clientId,
    project_name: projectName,
    access_code: accessCode,
    preview_kind: previewKind,
    preview_path: previewPath,
    payment_status: "none",
    download_path: null,
  });
  if (error) throw new Error(`فشل إنشاء المشروع: ${error.message}`);

  revalidatePath("/admin/dashboard");
}

export async function deleteClientAction(formData: FormData) {
  await requireAdmin();
  const supabase = getSupabaseAdmin();
  const id = String(formData.get("id") || "");
  if (!id) return;

  const { data: client } = await supabase
    .from("clients")
    .select("preview_path, download_path")
    .eq("id", id)
    .maybeSingle();

  const pathsToRemove = [client?.preview_path, client?.download_path].filter(
    (path): path is string => Boolean(path)
  );
  if (pathsToRemove.length > 0) {
    await supabase.storage.from(PROTECTED_BUCKET).remove(pathsToRemove);
  }
  await supabase.from("clients").delete().eq("id", id);

  revalidatePath("/admin/dashboard");
}

export async function uploadClientPreviewAction(formData: FormData) {
  await requireAdmin();
  const supabase = getSupabaseAdmin();
  const clientId = String(formData.get("client_id") || "");
  const file = formData.get("preview_file");
  if (!clientId || !(file instanceof File) || file.size === 0) return;

  const path = `clients/${clientId}/preview-${safeFileName(file.name)}`;
  const { error } = await supabase.storage
    .from(PROTECTED_BUCKET)
    .upload(path, file, { contentType: file.type, upsert: true });
  if (error) throw new Error(`فشل رفع المعاينة: ${error.message}`);

  await supabase.from("clients").update({ preview_path: path }).eq("id", clientId);
  revalidatePath("/admin/dashboard");
}

export async function uploadClientOriginalAction(formData: FormData) {
  await requireAdmin();
  const supabase = getSupabaseAdmin();
  const clientId = String(formData.get("client_id") || "");
  const file = formData.get("original_file");
  if (!clientId || !(file instanceof File) || file.size === 0) return;

  const path = `clients/${clientId}/original-${safeFileName(file.name)}`;
  const { error } = await supabase.storage
    .from(PROTECTED_BUCKET)
    .upload(path, file, { contentType: file.type, upsert: true });
  if (error) throw new Error(`فشل رفع الملف الأصلي: ${error.message}`);

  await supabase.from("clients").update({ download_path: path }).eq("id", clientId);
  revalidatePath("/admin/dashboard");
}

export async function setPaymentStatusAction(formData: FormData) {
  await requireAdmin();
  const supabase = getSupabaseAdmin();
  const clientId = String(formData.get("client_id") || "");
  const status = String(formData.get("status") || "") as PaymentStatus;
  if (!clientId || !["none", "pending", "paid"].includes(status)) return;

  await supabase.from("clients").update({ payment_status: status }).eq("id", clientId);
  revalidatePath("/admin/dashboard");
}
