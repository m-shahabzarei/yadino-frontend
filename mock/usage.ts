import type {UsageMetric} from "@/types";

export const usageMetrics: UsageMetric[] = [
  {
    id: "usage-credits",
    label: "اعتبار ماهانه",
    used: 124,
    limit: 300,
    unit: "اعتبار",
    description: "برای گفت‌وگوها و تولیدهای متنی و ساختاریافته مصرف می‌شود.",
    accent: "#6366F1",
  },
  {
    id: "usage-images",
    label: "تولید تصویر",
    used: 11,
    limit: 40,
    unit: "خروجی",
    description: "ظرفیت ساخت تصویرهای آموزشی، کاور و محتوای بصری.",
    accent: "#8B5CF6",
  },
  {
    id: "usage-videos",
    label: "تولید ویدیو",
    used: 3,
    limit: 12,
    unit: "خروجی",
    description: "برای ساخت ویدیوهای کوتاه، معرفی درس و سناریوهای آموزشی.",
    accent: "#0EA5E9",
  },
  {
    id: "usage-chatbots",
    label: "چت‌بات اختصاصی",
    used: 1,
    limit: 5,
    unit: "بات",
    description: "تعداد بات‌های دانش‌محور قابل ساخت در پلن فعلی.",
    accent: "#10B981",
  },
];
