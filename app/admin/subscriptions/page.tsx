import type {Metadata} from "next";
import dynamic from "next/dynamic";

import {AdminPageSkeleton} from "@/features/admin/components/admin-page-skeleton";

const AdminSubscriptionsPage = dynamic(
  () => import("@/features/admin/components/admin-subscriptions-page").then((mod) => mod.AdminSubscriptionsPage),
  {
    loading: () => <AdminPageSkeleton />,
  }
);

export const metadata: Metadata = {
  title: "مدیریت اشتراک‌ها",
  description: "پنل مدیریت پلن‌های Plus، Pro و Expert در یادینو.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminSubscriptionsRoute() {
  return <AdminSubscriptionsPage />;
}
