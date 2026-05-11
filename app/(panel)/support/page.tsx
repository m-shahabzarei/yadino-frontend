import type {Metadata} from "next";

import {SupportOverviewPage} from "@/features/support/components/support-overview-page";

export const metadata: Metadata = {
  title: "پشتیبانی",
  description: "راه‌های ارتباط با پشتیبانی یادینو و ورود به بخش ثبت و پیگیری تیکت‌ها.",
};

export default function SupportRoute() {
  return <SupportOverviewPage />;
}
