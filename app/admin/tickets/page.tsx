import type {Metadata} from "next";

import {AdminTicketsPage} from "@/features/admin/components/admin-tickets-page";

export const metadata: Metadata = {
  title: "تیکت‌ها",
  description: "مدیریت تیکت‌های پشتیبانی، ثبت پاسخ ادمین و بستن تیکت‌ها.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminTicketsRoute() {
  return <AdminTicketsPage />;
}
