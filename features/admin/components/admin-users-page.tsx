"use client";

import {useEffect, useState} from "react";
import {MoreHorizontal, Search, SlidersHorizontal} from "lucide-react";

import {Badge} from "@/components/ui/badge";
import {Button} from "@/components/ui/button";
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {ErrorState} from "@/components/ui/error-state";
import {Input} from "@/components/ui/input";
import {Skeleton} from "@/components/ui/skeleton";
import {listAdminUsers} from "@/services/api";
import {useToastStore} from "@/stores/toast-store";
import type {AdminUser, AdminUsersQuery, SubscriptionTier} from "@/types";

function MobileUserCard({user, onChangeSubscription, onDelete}: {
  user: AdminUser;
  onChangeSubscription: (user: AdminUser, tier: SubscriptionTier) => void;
  onDelete: (user: AdminUser) => void;
}) {
  return (
    <Card className="md:hidden">
      <CardHeader>
        <div className="space-y-1">
          <CardTitle className="text-lg">{user.fullName}</CardTitle>
          <CardDescription>{user.email}</CardDescription>
        </div>
      </CardHeader>
      <CardContent className="space-y-3 text-sm text-muted-foreground">
        <div className="flex items-center justify-between gap-3">
          <span>اشتراک</span>
          <Badge variant="secondary">{user.subscription.toUpperCase()}</Badge>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="secondary" className="w-full">اقدام‌ها</Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>اقدام‌های کاربر</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>تغییر اشتراک</DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                <DropdownMenuItem onClick={() => onChangeSubscription(user, "plus")}>Plus</DropdownMenuItem>
                <DropdownMenuItem onClick={() => onChangeSubscription(user, "pro")}>Pro</DropdownMenuItem>
                <DropdownMenuItem onClick={() => onChangeSubscription(user, "expert")}>Expert</DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
            <DropdownMenuItem className="text-destructive focus:text-destructive" onClick={() => onDelete(user)}>
              حذف کاربر
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </CardContent>
    </Card>
  );
}

export function AdminUsersPage() {
  const pushToast = useToastStore((state) => state.pushToast);
  const [query, setQuery] = useState<AdminUsersQuery>({
    search: "",
    status: "all",
    subscription: "all",
    page: 1,
    pageSize: 6,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [totalPages, setTotalPages] = useState(1);

  function updateQuery(updater: AdminUsersQuery | ((prev: AdminUsersQuery) => AdminUsersQuery)) {
    setLoading(true);
    setError(null);
    setQuery(updater);
  }

  useEffect(() => {
    let active = true;

    listAdminUsers(query)
      .then((payload) => {
        if (!active) {
          return;
        }
        setUsers(payload.users.items);
        setTotalPages(payload.users.totalPages);
      })
      .catch((reason) => {
        if (!active) {
          return;
        }
        setError(reason instanceof Error ? reason.message : "خطا در دریافت کاربران");
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [query]);

  function handleChangeSubscription(user: AdminUser, tier: SubscriptionTier) {
    pushToast({
      title: "درخواست تغییر اشتراک ثبت شد",
      description: `اشتراک ${user.fullName} به ${tier.toUpperCase()} به‌صورت نمایشی تغییر کرد.`,
      variant: "info",
    });
  }

  function handleDeleteUser(user: AdminUser) {
    pushToast({
      title: "درخواست حذف کاربر ثبت شد",
      description: `${user.fullName} به‌صورت نمایشی حذف شد و برای اتصال به API واقعی آماده است.`,
      variant: "info",
    });
  }

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight text-foreground">مدیریت کاربران</h1>
        <p className="max-w-3xl text-base leading-8 text-muted-foreground">
          در این بخش فقط تغییر اشتراک و حذف کاربر در دسترس است.
        </p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
            <div>
              <CardTitle>فهرست کاربران</CardTitle>
              <CardDescription>مدیریت اشتراک و حذف کاربران.</CardDescription>
            </div>
            <div className="flex flex-col gap-3 md:flex-row md:items-center">
              <div className="relative min-w-64">
                <Search className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  value={query.search}
                  onChange={(event) => updateQuery((prev) => ({...prev, search: event.target.value, page: 1}))}
                  className="pr-10"
                  placeholder="جست‌وجوی نام یا ایمیل"
                  aria-label="جست‌وجوی کاربر"
                />
              </div>
              <div className="flex items-center gap-3">
                <SlidersHorizontal className="size-4 text-muted-foreground" />
                <select
                  aria-label="فیلتر اشتراک"
                  className="h-11 rounded-2xl border border-border bg-white px-4 text-sm outline-none focus:border-accent"
                  value={query.subscription}
                  onChange={(event) => updateQuery((prev) => ({...prev, subscription: event.target.value as SubscriptionTier | "all", page: 1}))}
                >
                  <option value="all">همه پلن‌ها</option>
                  <option value="plus">Plus</option>
                  <option value="pro">Pro</option>
                  <option value="expert">Expert</option>
                </select>
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-5">
          {loading ? (
            <div className="space-y-3">
              <Skeleton className="h-16 w-full rounded-2xl" />
              <Skeleton className="h-16 w-full rounded-2xl" />
              <Skeleton className="h-16 w-full rounded-2xl" />
            </div>
          ) : error ? (
            <ErrorState title="دریافت کاربران ناموفق بود" description={error} />
          ) : users.length ? (
            <>
              <div className="hidden overflow-x-auto md:block">
                <table className="w-full min-w-3xl border-separate border-spacing-y-3 text-sm">
                  <caption className="sr-only">جدول مدیریت کاربران</caption>
                  <thead>
                    <tr className="text-right text-muted-foreground">
                      <th className="px-4 py-2 font-medium">کاربر</th>
                      <th className="px-4 py-2 font-medium">اشتراک</th>
                      <th className="px-4 py-2 font-medium">اقدام‌ها</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((user) => (
                      <tr key={user.id} className="rounded-3xl bg-surface/70 text-foreground shadow-sm">
                        <td className="rounded-r-3xl px-4 py-4">
                          <div>
                            <p className="font-semibold">{user.fullName}</p>
                            <p className="text-xs text-muted-foreground">{user.email}</p>
                          </div>
                        </td>
                        <td className="px-4 py-4"><Badge variant="secondary">{user.subscription.toUpperCase()}</Badge></td>
                        <td className="rounded-l-3xl px-4 py-4">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon" aria-label={`اقدام‌ها برای ${user.fullName}`}>
                                <MoreHorizontal className="size-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuLabel>اقدام‌های کاربر</DropdownMenuLabel>
                              <DropdownMenuSeparator />
                              <DropdownMenuSub>
                                <DropdownMenuSubTrigger>تغییر اشتراک</DropdownMenuSubTrigger>
                                <DropdownMenuSubContent>
                                  <DropdownMenuItem onClick={() => handleChangeSubscription(user, "plus")}>Plus</DropdownMenuItem>
                                  <DropdownMenuItem onClick={() => handleChangeSubscription(user, "pro")}>Pro</DropdownMenuItem>
                                  <DropdownMenuItem onClick={() => handleChangeSubscription(user, "expert")}>Expert</DropdownMenuItem>
                                </DropdownMenuSubContent>
                              </DropdownMenuSub>
                              <DropdownMenuItem className="text-destructive focus:text-destructive" onClick={() => handleDeleteUser(user)}>
                                حذف کاربر
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="grid gap-4 md:hidden">
                {users.map((user) => (
                  <MobileUserCard
                    key={user.id}
                    user={user}
                    onChangeSubscription={handleChangeSubscription}
                    onDelete={handleDeleteUser}
                  />
                ))}
              </div>

              <div className="flex flex-col gap-3 rounded-3xl bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-muted-foreground">
                  صفحه {query.page} از {totalPages}
                </p>
                <div className="flex items-center gap-3">
                  <Button
                    variant="secondary"
                    disabled={query.page <= 1}
                    onClick={() => updateQuery((prev) => ({...prev, page: prev.page - 1}))}
                  >
                    قبلی
                  </Button>
                  <Button
                    variant="secondary"
                    disabled={query.page >= totalPages}
                    onClick={() => updateQuery((prev) => ({...prev, page: prev.page + 1}))}
                  >
                    بعدی
                  </Button>
                </div>
              </div>
            </>
          ) : (
            <ErrorState
              title="کاربری پیدا نشد"
              description="فیلترها را تغییر دهید یا عبارت جست‌وجوی دیگری وارد کنید."
            />
          )}
        </CardContent>
      </Card>
    </div>
  );
}
