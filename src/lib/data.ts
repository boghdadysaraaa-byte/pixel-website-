import "server-only";
import {
  getSupabaseAdmin,
  getPublicUrl,
  createSignedUrl,
  PORTFOLIO_BUCKET,
  PROTECTED_BUCKET,
} from "@/lib/supabase";
import type { ClientProject, PortfolioItem } from "@/lib/types";

const PLACEHOLDER_PORTFOLIO: PortfolioItem[] = [
  {
    id: "placeholder-1",
    title: "اسم المشروع",
    kind: "video",
    description: "وصف قصير للمشروع هيتحط هنا لما تضيفي عمل حقيقي من لوحة التحكم.",
    cover_path: null,
    sort_order: 0,
    created_at: new Date().toISOString(),
  },
  {
    id: "placeholder-2",
    title: "اسم المشروع",
    kind: "poster",
    description: "وصف قصير للمشروع هيتحط هنا لما تضيفي عمل حقيقي من لوحة التحكم.",
    cover_path: null,
    sort_order: 1,
    created_at: new Date().toISOString(),
  },
  {
    id: "placeholder-3",
    title: "اسم المشروع",
    kind: "media",
    description: "وصف قصير للمشروع هيتحط هنا لما تضيفي عمل حقيقي من لوحة التحكم.",
    cover_path: null,
    sort_order: 2,
    created_at: new Date().toISOString(),
  },
];

/**
 * لو Supabase لسه مش متظبطة (أو حصل أي خطأ اتصال)، بيرجع بيانات placeholder
 * عشان الموقع يفضل شغال بدل ما يقع.
 */
export async function getPortfolioItems(): Promise<{
  items: PortfolioItem[];
  usingPlaceholders: boolean;
}> {
  try {
    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase
      .from("portfolio_items")
      .select("*")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false });

    if (error) throw error;
    if (!data || data.length === 0) {
      return { items: PLACEHOLDER_PORTFOLIO, usingPlaceholders: true };
    }
    return { items: data as PortfolioItem[], usingPlaceholders: false };
  } catch {
    return { items: PLACEHOLDER_PORTFOLIO, usingPlaceholders: true };
  }
}

export function portfolioCoverUrl(item: PortfolioItem): string | null {
  if (!item.cover_path) return null;
  return getPublicUrl(PORTFOLIO_BUCKET, item.cover_path);
}

export async function getClientProjectById(id: string): Promise<ClientProject | null> {
  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase
    .from("clients")
    .select("*")
    .eq("id", id)
    .maybeSingle();
  if (error || !data) return null;
  return data as ClientProject;
}

export async function getClientPreviewUrl(project: ClientProject): Promise<string | null> {
  if (!project.preview_path) return null;
  return createSignedUrl(PROTECTED_BUCKET, project.preview_path, 300);
}

export async function getClientDownloadUrl(project: ClientProject): Promise<string | null> {
  if (project.payment_status !== "paid" || !project.download_path) return null;
  return createSignedUrl(PROTECTED_BUCKET, project.download_path, 300);
}

// ---------- بيانات لوحة تحكم الأدمن (بدون placeholders) ----------

export async function getAllClientsForAdmin(): Promise<ClientProject[]> {
  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase
    .from("clients")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw new Error(`تعذر تحميل العملاء: ${error.message}`);
  return (data as ClientProject[]) ?? [];
}

export async function getAllPortfolioItemsForAdmin(): Promise<PortfolioItem[]> {
  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase
    .from("portfolio_items")
    .select("*")
    .order("sort_order", { ascending: true });
  if (error) throw new Error(`تعذر تحميل الأعمال: ${error.message}`);
  return (data as PortfolioItem[]) ?? [];
}
