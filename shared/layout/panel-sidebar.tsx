"use client";

import Link from "next/link";
import {usePathname} from "next/navigation";
import {ChevronLeft, LogOut, Menu, PanelRightClose, PanelRightOpen} from "lucide-react";
import {useTranslations} from "next-intl";

import {Button} from "@/components/ui/button";
import {Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger} from "@/components/ui/sheet";
import {cn} from "@/lib/utils";
import {useAuthStore} from "@/stores/auth-store";
import {useUiStore} from "@/stores/ui-store";
import {Logo} from "@/shared/branding/logo";
import {panelNavItems} from "@/shared/navigation/panel-nav";

const subscriptionLabels = {
  plus: "Plus",
  pro: "Pro",
  expert: "Expert",
};

function SidebarLinks({collapsed = false, onNavigate}: {collapsed?: boolean; onNavigate?: () => void}) {
  const pathname = usePathname();

  return (
    <nav className="flex flex-col gap-2">
      {panelNavItems.map((item) => {
        const Icon = item.icon;
        const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);

        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            aria-label={item.title}
            title={collapsed ? item.title : undefined}
            className={cn(
              "group flex rounded-2xl text-sm font-medium transition",
              collapsed ? "justify-center px-3 py-3" : "items-center justify-between px-4 py-3",
              isActive ? "bg-foreground text-white shadow-lg shadow-foreground/10" : "text-muted-foreground hover:bg-surface hover:text-foreground"
            )}
          >
            <span className={cn("flex items-center", collapsed ? "justify-center" : "gap-3")}>
              <Icon className="size-5 shrink-0" />
              {!collapsed ? item.title : null}
            </span>
            {!collapsed ? <ChevronLeft className={cn("size-4 transition", isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100")} /> : null}
          </Link>
        );
      })}
    </nav>
  );
}

function ProfileCard({collapsed = false, onNavigate}: {collapsed?: boolean; onNavigate?: () => void}) {
  const user = useAuthStore((state) => state.user);
  const t = useTranslations("common");

  return (
    <Link
      href="/account"
      onClick={onNavigate}
      aria-label={user.fullName}
      title={collapsed ? user.fullName : undefined}
      className={cn(
        "mt-auto rounded-3xl border border-border bg-surface/70 transition hover:border-accent/30 hover:bg-white",
        collapsed ? "flex items-center justify-center p-0" : "flex items-center gap-3 p-4"
      )}
    >
      <div className="flex size-12 items-center justify-center rounded-2xl bg-accent/10 text-sm font-semibold text-accent">
        {user.avatarFallback}
      </div>
      {!collapsed ? (
        <>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-foreground">{user.fullName}</p>
            <p className="truncate text-xs text-muted-foreground">
              {t("currentPlan")}: {subscriptionLabels[user.subscription]}
            </p>
          </div>
          <LogOut className="size-4 text-muted-foreground" />
        </>
      ) : null}
    </Link>
  );
}

export function PanelSidebar() {
  const t = useTranslations("common");
  const mobileSidebarOpen = useUiStore((state) => state.mobileSidebarOpen);
  const setMobileSidebarOpen = useUiStore((state) => state.setMobileSidebarOpen);
  const sidebarCollapsed = useUiStore((state) => state.sidebarCollapsed);
  const setSidebarCollapsed = useUiStore((state) => state.setSidebarCollapsed);

  return (
    <>
      <aside
        className={cn(
          "sticky top-6 hidden h-[calc(100vh-3rem)] shrink-0 flex-col rounded-[2rem] border border-border bg-white p-6 shadow-[0_24px_80px_-36px_rgba(15,23,42,0.24)] transition-[width,padding] duration-200 lg:flex",
          sidebarCollapsed ? "w-15 px-2" : "w-65"
        )}
      >
        <div className={cn("flex items-center", sidebarCollapsed ? "justify-center" : "justify-between gap-3")}>
          {!sidebarCollapsed ? <Logo /> : null}
          <Button
            variant="ghost"
            size="icon"
            className="rounded-2xl text-muted-foreground hover:bg-surface hover:text-foreground"
            aria-label={sidebarCollapsed ? "باز کردن منو" : "جمع کردن منو"}
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
          >
            {sidebarCollapsed ? <PanelRightOpen className="size-5" /> : <PanelRightClose className="size-5" />}
          </Button>
        </div>
        <div className="mt-10 flex flex-1 flex-col justify-between gap-8">
          <SidebarLinks collapsed={sidebarCollapsed} />
          <ProfileCard collapsed={sidebarCollapsed} />
        </div>
      </aside>

      <Sheet open={mobileSidebarOpen} onOpenChange={setMobileSidebarOpen}>
        <SheetTrigger asChild>
          <Button variant="secondary" size="icon" className="lg:hidden" aria-label={t("openMenu")}>
            <Menu className="size-5" />
          </Button>
        </SheetTrigger>
        <SheetContent side="right" className="flex flex-col gap-8">
          <SheetHeader>
            <SheetTitle>
              <Logo href="/" />
            </SheetTitle>
          </SheetHeader>
          <SidebarLinks onNavigate={() => setMobileSidebarOpen(false)} />
          <ProfileCard onNavigate={() => setMobileSidebarOpen(false)} />
        </SheetContent>
      </Sheet>
    </>
  );
}
