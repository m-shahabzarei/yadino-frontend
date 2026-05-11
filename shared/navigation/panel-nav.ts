import {Bot, CreditCard, LifeBuoy, UserCircle2, type LucideIcon} from "lucide-react";

export interface PanelNavItem {
  title: string;
  href: string;
  icon: LucideIcon;
}

export const panelNavItems: PanelNavItem[] = [
  {
    title: "ابزارها",
    href: "/tools",
    icon: Bot,
  },
  {
    title: "حساب کاربری",
    href: "/account",
    icon: UserCircle2,
  },
  {
    title: "اشتراک",
    href: "/subscription",
    icon: CreditCard,
  },
  {
    title: "پشتیبانی",
    href: "/support",
    icon: LifeBuoy,
  },
];
