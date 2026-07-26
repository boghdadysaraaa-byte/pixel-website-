export type PaymentStatus = "none" | "pending" | "paid";
export type PreviewKind = "video" | "poster";
export type PortfolioKind = "video" | "poster" | "media";

export interface ClientProject {
  id: string;
  project_name: string;
  access_code: string;
  preview_kind: PreviewKind;
  preview_path: string | null;
  payment_status: PaymentStatus;
  download_path: string | null;
  created_at: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  kind: PortfolioKind;
  description: string;
  cover_path: string | null;
  sort_order: number;
  created_at: string;
}

export const PAYMENT_STATUS_LABELS: Record<PaymentStatus, string> = {
  none: "لسه مفيش",
  pending: "في انتظار الدفع",
  paid: "متأكد الدفع",
};

export const PORTFOLIO_KIND_LABELS: Record<PortfolioKind, string> = {
  video: "فيديو",
  poster: "بوستر",
  media: "ميديا باينج",
};
