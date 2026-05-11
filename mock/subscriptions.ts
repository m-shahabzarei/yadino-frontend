import type {SubscriptionPlan} from "@/types";

export const subscriptions: SubscriptionPlan[] = [
  {
    id: "plus",
    name: "Plus",
    priceMonthly: 590000,
    description: "برای شروع حرفه‌ای مدرس‌های فردی و تولید محتوای سبک.",
    features: [
      "دسترسی به ابزارهای پایه و چت هوشمند",
      "۱۲۰ اعتبار هوش مصنوعی در ماه",
      "خروجی استاندارد برای متن و فلش‌کارت",
    ],
    usageLimits: {
      credits: 120,
      images: 12,
      videos: 4,
      chatbots: 1,
    },
    ctaLabel: "ارتقا به Plus",
  },
  {
    id: "pro",
    name: "Pro",
    priceMonthly: 890000,
    description: "برای مدرس‌ها، تیم‌های آموزشی و جریان کاری روزانه با خروجی‌های کامل.",
    features: [
      "دسترسی کامل به همه ابزارها",
      "۳۰۰ اعتبار هوش مصنوعی در ماه",
      "خروجی پیشرفته برای تصویر، ویدیو و ارائه",
      "اولویت پردازش و تجربه سریع‌تر",
    ],
    usageLimits: {
      credits: 300,
      images: 40,
      videos: 12,
      chatbots: 5,
    },
    highlight: true,
    ctaLabel: "پلن فعلی",
  },
  {
    id: "expert",
    name: "Expert",
    priceMonthly: 1690000,
    description: "برای استودیوهای آموزشی، مؤسسات و تیم‌های چندنقشی با نیازهای سنگین‌تر.",
    features: [
      "اعتبار و ظرفیت بالاتر برای همه ابزارها",
      "ساخت چت‌بات‌های اختصاصی بیشتر",
      "خروجی آماده همکاری تیمی و اتصال API",
      "پشتیبانی اولویت‌دار و تنظیمات سازمانی",
    ],
    usageLimits: {
      credits: 900,
      images: 120,
      videos: 40,
      chatbots: 20,
    },
    ctaLabel: "ارتقا به Expert",
  },
];
