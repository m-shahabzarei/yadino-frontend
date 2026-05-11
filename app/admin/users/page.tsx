import type {Metadata} from "next";
import dynamic from "next/dynamic";

import {AdminPageSkeleton} from "@/features/admin/components/admin-page-skeleton";

const AdminUsersPage = dynamic(
  () => import("@/features/admin/components/admin-users-page").then((mod) => mod.AdminUsersPage),
  {
    loading: () => <AdminPageSkeleton />,
  }
);

export const metadata: Metadata = {
  title: "مدیریت کاربران",
  description: "پنل مدیریت کاربران یادینو برای جست‌وجو، فیلتر و پایش مصرف و اشتراک.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminUsersRoute() {
  return <AdminUsersPage />;
}
