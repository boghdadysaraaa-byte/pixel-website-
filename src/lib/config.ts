export const SITE_NAME = "Pixel";

export const NAV_LINKS = [
  { href: "#home", label: "الرئيسية" },
  { href: "#portfolio", label: "أعمالنا" },
  { href: "#services", label: "خدماتنا" },
  { href: "#about", label: "من نحن" },
  { href: "#contact", label: "تواصل" },
];

export const SERVICES = [
  {
    title: "تصوير فيديو",
    description: "تصوير احترافي بجودة سينمائية لكل احتياجاتكم الإعلانية والتسويقية.",
  },
  {
    title: "مونتاج",
    description: "بوست برودكشن كامل — مونتاج، تلوين، وصوت يخدم قصة المحتوى.",
  },
  {
    title: "تصميم بوسترات",
    description: "تصميمات بصرية جريئة تلفت الانتباه وتعبّر عن هوية علامتكم.",
  },
  {
    title: "ميديا باينج",
    description: "إدارة وشراء إعلانات ممولة توصل المحتوى للجمهور الصح بأفضل عائد.",
  },
];

export function whatsappDownloadLink(whatsappNumber: string, projectName: string): string {
  const message = `مرحبًا Pixel، أنا جاهز/ة لتحميل النسخة الأصلية لمشروع "${projectName}" وحوّلت المبلغ المطلوب.`;
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}
