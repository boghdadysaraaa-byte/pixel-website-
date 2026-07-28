export type CategorySlug = "hijabs" | "abayas" | "dresses";

export type Category = {
  slug: CategorySlug;
  name: string;
  description: string;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  category: CategorySlug;
  price: number;
  compareAtPrice?: number;
  colors: string[];
  sizes: string[];
  material: string;
  description: string;
  care: string;
  rating: number;
  reviewsCount: number;
  bestSeller?: boolean;
  isNew?: boolean;
  stock: number;
};

export type CartLine = {
  productId: string;
  color: string;
  size: string;
  quantity: number;
};
