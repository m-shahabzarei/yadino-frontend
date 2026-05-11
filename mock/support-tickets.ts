import type {SupportContact, SupportTicket} from "@/types";

export const supportContact: SupportContact = {
  email: "yadino.support@gmail.com",
  phone: "021-91012345",
  availability: "شنبه تا پنج‌شنبه، ۹ تا ۱۸",
};

export const supportTickets: SupportTicket[] = [
  {
    id: "ticket-1005",
    ticketNumber: "TCK-1005",
    title: "خروجی پاورپوینت کامل ساخته نمی‌شود",
    status: "open",
    createdAt: "2026-05-09T08:20:00.000Z",
    updatedAt: "2026-05-10T09:40:00.000Z",
    requester: {
      id: "user-1",
      fullName: "سارا محمدی",
      email: "sara@yadino.app",
      mobile: "09123456789",
    },
    messages: [
      {
        id: "ticket-1005-msg-1",
        role: "user",
        content: "سلام، برای ابزار پاورپوینت وقتی روی تولید می‌زنم فقط دو اسلاید اول ساخته می‌شود و ادامه خروجی خالی است.",
        createdAt: "2026-05-09T08:20:00.000Z",
      },
      {
        id: "ticket-1005-msg-2",
        role: "admin",
        content: "سلام، مشکل را بررسی کردیم. فعلاً به‌صورت موقت متن را کوتاه‌تر وارد کنید تا خروجی کامل برگردد. به‌محض رفع نهایی اطلاع می‌دهیم.",
        createdAt: "2026-05-10T09:40:00.000Z",
      },
    ],
  },
  {
    id: "ticket-1004",
    ticketNumber: "TCK-1004",
    title: "اعتبار اشتراک بعد از تمدید دیر به‌روزرسانی شد",
    status: "closed",
    createdAt: "2026-05-07T11:10:00.000Z",
    updatedAt: "2026-05-08T12:30:00.000Z",
    requester: {
      id: "user-1",
      fullName: "سارا محمدی",
      email: "sara@yadino.app",
      mobile: "09123456789",
    },
    messages: [
      {
        id: "ticket-1004-msg-1",
        role: "user",
        content: "بعد از تمدید پلن Pro اعتبارم همان مقدار قبلی مانده و در داشبورد افزایش پیدا نکرده است.",
        createdAt: "2026-05-07T11:10:00.000Z",
      },
      {
        id: "ticket-1004-msg-2",
        role: "admin",
        content: "اعتبار شما به‌روزرسانی شد و اکنون مقدار درست در حساب نمایش داده می‌شود. اگر دوباره این اتفاق افتاد همین‌جا پیام بدهید.",
        createdAt: "2026-05-08T12:30:00.000Z",
      },
    ],
  },
  {
    id: "ticket-1003",
    ticketNumber: "TCK-1003",
    title: "پاسخ چت خیلی دیر می‌رسد",
    status: "open",
    createdAt: "2026-05-09T06:50:00.000Z",
    updatedAt: "2026-05-10T08:10:00.000Z",
    requester: {
      id: "user-2",
      fullName: "علی رضایی",
      email: "ali@yadino.app",
      mobile: "09121234567",
    },
    messages: [
      {
        id: "ticket-1003-msg-1",
        role: "user",
        content: "از صبح پاسخ چت هوش مصنوعی برای من با تأخیر خیلی زیاد می‌رسد و بعضی وقت‌ها اصلاً کامل نمی‌شود.",
        createdAt: "2026-05-09T06:50:00.000Z",
      },
      {
        id: "ticket-1003-msg-2",
        role: "admin",
        content: "تا این لحظه اختلال سراسری ثبت نشده، اما صف درخواست شما را بررسی می‌کنیم. اگر باز هم تکرار شد ساعت دقیق را بفرستید.",
        createdAt: "2026-05-10T08:10:00.000Z",
      },
    ],
  },
  {
    id: "ticket-1002",
    ticketNumber: "TCK-1002",
    title: "ورود به پنل بعد از تغییر رمز انجام نمی‌شود",
    status: "open",
    createdAt: "2026-05-08T09:05:00.000Z",
    updatedAt: "2026-05-09T14:15:00.000Z",
    requester: {
      id: "user-3",
      fullName: "نرگس سلطانی",
      email: "narges@yadino.app",
      mobile: "09351234567",
    },
    messages: [
      {
        id: "ticket-1002-msg-1",
        role: "user",
        content: "بعد از اینکه رمز را عوض کردم، دوباره به پنل برنمی‌گردم و صفحه ورود رفرش می‌شود.",
        createdAt: "2026-05-08T09:05:00.000Z",
      },
      {
        id: "ticket-1002-msg-2",
        role: "admin",
        content: "احتمالاً نشست قبلی شما منقضی شده است. لطفاً یک‌بار از مرورگر خارج شوید و دوباره تست کنید. اگر ادامه داشت اطلاع دهید.",
        createdAt: "2026-05-09T14:15:00.000Z",
      },
    ],
  },
  {
    id: "ticket-1001",
    ticketNumber: "TCK-1001",
    title: "درخواست راهنمایی برای ساخت چت‌بات آموزشی",
    status: "closed",
    createdAt: "2026-05-05T10:30:00.000Z",
    updatedAt: "2026-05-06T13:00:00.000Z",
    requester: {
      id: "user-4",
      fullName: "مهدی عباسی",
      email: "mehdi@yadino.app",
      mobile: "09190011223",
    },
    messages: [
      {
        id: "ticket-1001-msg-1",
        role: "user",
        content: "برای ساخت چت‌بات آموزشی اگر فایل PDF نداشته باشم، فقط با متن هم می‌توانم بات را آماده کنم؟",
        createdAt: "2026-05-05T10:30:00.000Z",
      },
      {
        id: "ticket-1001-msg-2",
        role: "admin",
        content: "بله، می‌توانید فقط با متن هم چت‌بات را بسازید. اگر بعداً فایل اضافه شد، همان داده را می‌شود کامل‌تر کرد. این گفتگو بسته شد.",
        createdAt: "2026-05-06T13:00:00.000Z",
      },
    ],
  },
];
