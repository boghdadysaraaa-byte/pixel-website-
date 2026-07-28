import type { Category, Product } from "./types";

export const categories: Category[] = [
  {
    slug: "hijabs",
    name: "حجابات",
    description: "قطن، ساتان، وشيفون بألوان هادئة",
  },
  {
    slug: "abayas",
    name: "عبايات",
    description: "قصّات واسعة ومريحة بخامات فاخرة",
  },
  {
    slug: "dresses",
    name: "فساتين محجبات",
    description: "فساتين محتشمة لكل المناسبات",
  },
];

const colorPalette = ["#F2B9C4", "#B7DCE8", "#5B6B7E", "#E8D5C4", "#C9B8A8", "#EDEAE3"];

export const products: Product[] = [
  {
    id: "1",
    slug: "hijab-cotton-rose",
    name: "حجاب قطن روز",
    category: "hijabs",
    price: 180,
    compareAtPrice: 220,
    colors: ["#F2B9C4", "#B7DCE8", "#5B6B7E"],
    sizes: ["مقاس واحد"],
    material: "قطن 100%",
    description:
      "حجاب قطن ناعم وخفيف على البشرة، مناسب للاستخدام اليومي، يحافظ على شكله بعد الغسيل ولا يحتاج كي كتير.",
    care: "غسيل يدوي بماء بارد، تجنبي التبييض، كي بحرارة منخفضة.",
    rating: 4.8,
    reviewsCount: 42,
    bestSeller: true,
    stock: 24,
  },
  {
    id: "2",
    slug: "hijab-satin-pearl",
    name: "حجاب ساتان بيرل",
    category: "hijabs",
    price: 210,
    colors: ["#B7DCE8", "#EDEAE3", "#5B6B7E"],
    sizes: ["مقاس واحد"],
    material: "ساتان فاخر",
    description: "حجاب ساتان بلمعة راقية، مثالي للمناسبات والسهرات.",
    care: "غسيل يدوي بماء بارد، تنشيف في الظل.",
    rating: 4.6,
    reviewsCount: 27,
    isNew: true,
    stock: 15,
  },
  {
    id: "3",
    slug: "hijab-chiffon-cloud",
    name: "حجاب شيفون كلاود",
    category: "hijabs",
    price: 160,
    compareAtPrice: 195,
    colors: ["#F2B9C4", "#EDEAE3"],
    sizes: ["مقاس واحد"],
    material: "شيفون خفيف",
    description: "خامة شيفون خفيفة جدًا وسهلة اللف، مثالية لأجواء الصيف.",
    care: "غسيل يدوي، تجنبي العصر القوي.",
    rating: 4.5,
    reviewsCount: 33,
    stock: 30,
  },
  {
    id: "4",
    slug: "abaya-classic-navy",
    name: "عباية كلاسيك نيفي",
    category: "abayas",
    price: 650,
    compareAtPrice: 780,
    colors: ["#5B6B7E", "#C9B8A8"],
    sizes: ["S", "M", "L", "XL"],
    material: "كريب فاخر",
    description:
      "عباية بقصة واسعة مريحة، خامة كريب لا تحتاج كي كتير، مناسبة للاستخدام اليومي والخروجات.",
    care: "غسيل جاف يفضّل، أو غسيل يدوي بماء بارد.",
    rating: 4.9,
    reviewsCount: 58,
    bestSeller: true,
    stock: 18,
  },
  {
    id: "5",
    slug: "abaya-embroidered-rose",
    name: "عباية مطرزة روز",
    category: "abayas",
    price: 890,
    colors: ["#5B6B7E", "#F2B9C4"],
    sizes: ["S", "M", "L"],
    material: "كريب مطرز",
    description: "تطريز يدوي أنيق على الأكمام والياقة، مناسبة للمناسبات.",
    care: "غسيل جاف فقط.",
    rating: 4.7,
    reviewsCount: 19,
    isNew: true,
    stock: 9,
  },
  {
    id: "6",
    slug: "abaya-everyday-sand",
    name: "عباية يومية ساند",
    category: "abayas",
    price: 540,
    colors: ["#C9B8A8", "#5B6B7E"],
    sizes: ["S", "M", "L", "XL"],
    material: "قطن مخلوط",
    description: "خامة مريحة وعملية للاستخدام اليومي، تهوية جيدة وخفة في الحركة.",
    care: "غسيل عادي بماء بارد.",
    rating: 4.4,
    reviewsCount: 21,
    stock: 26,
  },
  {
    id: "7",
    slug: "dress-modest-blush",
    name: "فستان بلاش محتشم",
    category: "dresses",
    price: 720,
    compareAtPrice: 850,
    colors: ["#F2B9C4", "#EDEAE3"],
    sizes: ["S", "M", "L"],
    material: "قماش كريب مبطن",
    description: "فستان طويل بأكمام واسعة وقصة محتشمة، مناسب للمناسبات النهارية.",
    care: "غسيل جاف يفضّل.",
    rating: 4.8,
    reviewsCount: 36,
    bestSeller: true,
    stock: 12,
  },
  {
    id: "8",
    slug: "dress-evening-sky",
    name: "فستان سواريه سكاي",
    category: "dresses",
    price: 980,
    colors: ["#B7DCE8", "#5B6B7E"],
    sizes: ["S", "M", "L", "XL"],
    material: "ساتان مطرز",
    description: "فستان سهرة بتفاصيل مطرزة، مناسب للأفراح والمناسبات المسائية.",
    care: "غسيل جاف فقط.",
    rating: 4.9,
    reviewsCount: 14,
    isNew: true,
    stock: 6,
  },
  {
    id: "9",
    slug: "dress-daily-cream",
    name: "فستان يومي كريمي",
    category: "dresses",
    price: 480,
    colors: ["#EDEAE3", "#C9B8A8"],
    sizes: ["S", "M", "L"],
    material: "قطن مخلوط",
    description: "فستان بسيط ومريح للاستخدام اليومي بقصة محتشمة أنيقة.",
    care: "غسيل عادي بماء بارد.",
    rating: 4.3,
    reviewsCount: 11,
    stock: 20,
  },
];

export function getCategory(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getRelatedProducts(product: Product, count = 4): Product[] {
  return products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, count);
}

export function getFeaturedProducts(count = 8): Product[] {
  return products.slice(0, count);
}

export { colorPalette };
