import type {Metadata} from "next";

import {SupportTicketsPage} from "@/features/support/components/support-tickets-page";

export const metadata: Metadata = {
  title: "تیکت‌های پشتیبانی",
  description: "مشاهده سابقه تیکت‌ها، وضعیت باز و بسته و ثبت پیام متنی برای پشتیبانی.",
};

export default function SupportTicketsRoute() {
  return <SupportTicketsPage />;
}
