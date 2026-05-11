"use client";

import Link from "next/link";
import {usePathname} from "next/navigation";
import {ChevronLeft, Menu, ShieldCheck} from "lucide-react";

import {Button} from "@/components/ui/button";
import {Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger} from "@/components/ui/sheet";
import {adminProfile} from "@/mock/admin-profile";
import {cn} from "@/lib/utils";
import {useUiStore} from "@/stores/ui-store";
import {Logo} from "@/shared/branding/logo";
import {adminNavItems} from "@/shared/navigation/admin-nav";

function AdminLinks({onNavigate}: {onNavigate?: () => void}) {
  const pathname = usePathname();

  return (
    <nav className="flex flex-col gap-2" aria-label="منوی مدیریت">
      {adminNavItems.map((item) => {
        const Icon = item.icon;
        const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);

        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            className={cn(
              "group flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/30",
              isActive ? "bg-foreground text-white shadow-lg shadow-foreground/10" : "text-muted-foreground hover:bg-surface hover:text-foreground"
            )}
          >
            <span className="flex items-center gap-3">
              <Icon className="size-5" />
              {item.title}
            </span>
            <ChevronLeft className={cn("size-4 transition", isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100")} />
          </Link>
        );
      })}
    </nav>
  );
}

function AdminProfileCard({onNavigate}: {onNavigate?: () => void}) {
  return (
    <Link
      href="/admin/users"
      onClick={onNavigate}
      className="mt-auto flex items-center gap-3 rounded-3xl border border-border bg-surface/70 p-4 transition hover:border-accent/30 hover:bg-white"
    >
      <div className="flex size-12 items-center justify-center rounded-2xl bg-accent/10 text-sm font-semibold text-accent">
        {adminProfile.avatarFallback}
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold text-foreground">{adminProfile.fullName}</p>
        <p className="truncate text-xs text-muted-foreground">{adminProfile.role}</p>
      </div>
      <ShieldCheck className="size-4 text-muted-foreground" />
    </Link>
  );
}

export function AdminSidebar() {
  const mobileSidebarOpen = useUiStore((state) => state.mobileSidebarOpen);
  const setMobileSidebarOpen = useUiStore((state) => state.setMobileSidebarOpen);

  return (
    <>
      <aside className="sticky top-6 hidden h-[calc(100vh-3rem)] w-80 flex-col rounded-[2rem] border border-border bg-white p-6 shadow-[0_24px_80px_-36px_rgba(15,23,42,0.24)] lg:flex">
        <Logo href="/admin/users" />
        <div className="mt-10 flex flex-1 flex-col justify-between gap-8">
          <AdminLinks />
          <AdminProfileCard />
        </div>
      </aside>

      <Sheet open={mobileSidebarOpen} onOpenChange={setMobileSidebarOpen}>
        <SheetTrigger asChild>
          <Button variant="secondary" size="icon" className="lg:hidden" aria-label="باز کردن منوی مدیریت">
            <Menu className="size-5" />
          </Button>
        </SheetTrigger>
        <SheetContent side="right" className="flex flex-col gap-8">
          <SheetHeader>
            <SheetTitle>
              <Logo href="/admin/users" />
            </SheetTitle>
          </SheetHeader>
          <AdminLinks onNavigate={() => setMobileSidebarOpen(false)} />
          <AdminProfileCard onNavigate={() => setMobileSidebarOpen(false)} />
        </SheetContent>
      </Sheet>
    </>
  );
}
