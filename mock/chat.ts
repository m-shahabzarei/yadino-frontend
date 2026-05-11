import type {ChatConversation, ChatModel} from "@/types";

export const chatModels: ChatModel[] = [
  {
    id: "fast-fa",
    label: "سریع",
    description: "برای پاسخ‌های کوتاه، ایده‌پردازی و کارهای روزمره.",
  },
  {
    id: "reasoning-fa",
    label: "تحلیلی",
    description: "برای طراحی درس، ساختاردهی و پاسخ‌های عمیق‌تر.",
  },
  {
    id: "creative-fa",
    label: "خلاق",
    description: "برای سناریو، عنوان‌سازی و تولید محتوای الهام‌بخش.",
  },
];

export const initialChatConversations: ChatConversation[] = [
  {
    id: "conv-1",
    title: "ایده برای کلاس زیست پایه دهم",
    model: "تحلیلی",
    updatedAt: "2026-05-10T09:40:00.000Z",
    messages: [
      {
        id: "msg-1",
        role: "user",
        content: "برای کلاس زیست پایه دهم یک فعالیت شروع جذاب پیشنهاد بده.",
        createdAt: "2026-05-10T09:38:00.000Z",
        status: "sent",
      },
      {
        id: "msg-2",
        role: "assistant",
        content: "می‌توانید با یک سناریوی کوتاه شروع کنید: اگر سلول‌ها می‌توانستند حرف بزنند، درباره نقش خود چه می‌گفتند؟ سپس دانش‌آموزان را به گروه‌های کوچک تقسیم کنید تا برای هر اندامک یک معرفی ۳۰ ثانیه‌ای بسازند.",
        createdAt: "2026-05-10T09:39:00.000Z",
        status: "sent",
      },
    ],
  },
  {
    id: "conv-2",
    title: "بازنویسی کپشن دوره",
    model: "خلاق",
    updatedAt: "2026-05-09T14:10:00.000Z",
    messages: [
      {
        id: "msg-3",
        role: "user",
        content: "برای دوره آنلاین برنامه‌ریزی درسی یک کپشن حرفه‌ای و کوتاه بنویس.",
        createdAt: "2026-05-09T14:07:00.000Z",
        status: "sent",
      },
      {
        id: "msg-4",
        role: "assistant",
        content: "اگر می‌خواهید کلاس‌هایتان منظم‌تر، هدفمندتر و کم‌استرس‌تر پیش برود، این دوره دقیقاً برای شما طراحی شده است.",
        createdAt: "2026-05-09T14:09:00.000Z",
        status: "sent",
      },
    ],
  },
];
