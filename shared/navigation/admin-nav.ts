import {CreditCard, Ticket, Users2, type LucideIcon} from "lucide-react";

export interface AdminNavItem {
  title: string;
  href: string;
  icon: LucideIcon;
}

export const adminNavItems: AdminNavItem[] = [
  {
    title: "مدیریت کاربران",
    href: "/admin/users",
    icon: Users2,
  },
  {
    title: "مدیریت اشتراک‌ها",
    href: "/admin/subscriptions",
    icon: CreditCard,
  },
  {
    title: "تیکت‌ها",
    href: "/admin/tickets",
    icon: Ticket,
  },
];
