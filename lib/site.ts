export const siteConfig = {
  name: "یادینو",
  englishName: "Yadino",
  description:
    "پلتفرم هوش مصنوعی آموزشی برای تولید محتوا، طراحی درس، فلش‌کارت، ارائه، تصویر، ویدیو و ساخت چت‌بات اختصاصی.",
  locale: "fa",
  direction: "rtl" as const,
  keywords: [
    "یادینو",
    "هوش مصنوعی آموزشی",
    "تولید محتوای آموزشی",
    "طراحی درس",
    "ساخت فلش کارت",
    "AI SaaS",
  ],
  cta: {
    primary: "/register",
    secondary: "/login",
    panel: "/tools",
  },
} as const;

export function getSiteUrl() {
  return process.env.NEXT_PUBLIC_SITE_URL?.trim() || null;
}
