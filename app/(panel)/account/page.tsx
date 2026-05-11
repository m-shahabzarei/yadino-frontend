"use client";

import {ShieldCheck, Sparkles, UserCircle2} from "lucide-react";

import {Badge} from "@/components/ui/badge";
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from "@/components/ui/card";
import {Tabs, TabsContent, TabsList, TabsTrigger} from "@/components/ui/tabs";
import {useSubscriptionStore} from "@/stores/subscription-store";
import {useUserStore} from "@/stores/user-store";

export default function AccountPage() {
  const user = useUserStore((state) => state.user);
  const metrics = useSubscriptionStore((state) => state.metrics);
  const currentPlan = useSubscriptionStore((state) => state.currentPlan);

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight text-foreground">حساب کاربری</h1>
        <p className="max-w-2xl text-base leading-8 text-muted-foreground">
          نمایی یکپارچه از اطلاعات پروفایل، پلن اشتراک، مصرف ابزارها و آمادگی امنیتی حساب شما.
        </p>
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
        <Card>
          <CardHeader>
            <div className="mb-3 flex size-14 items-center justify-center rounded-3xl bg-accent/10 text-accent">
              <UserCircle2 className="size-6" />
            </div>
            <CardTitle>{user.fullName}</CardTitle>
            <CardDescription className="leading-7">{user.role}</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-[1.75rem] bg-surface p-5">
              <p className="text-sm text-muted-foreground">نام کاربری</p>
              <p className="mt-2 text-base font-semibold text-foreground">{user.username}</p>
            </div>
            <div className="rounded-[1.75rem] bg-surface p-5">
              <p className="text-sm text-muted-foreground">شماره موبایل</p>
              <p className="mt-2 text-base font-semibold text-foreground" dir="ltr">
                {user.mobile}
              </p>
            </div>
            <div className="rounded-[1.75rem] bg-surface p-5">
              <p className="text-sm text-muted-foreground">پلن فعال</p>
              <p className="mt-2 text-base font-semibold text-foreground">{currentPlan.toUpperCase()}</p>
            </div>
            <div className="rounded-[1.75rem] bg-surface p-5">
              <p className="text-sm text-muted-foreground">ریست اعتبار</p>
              <p className="mt-2 text-base font-semibold text-foreground">{user.nextResetAt}</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>خلاصه اشتراک و مصرف</CardTitle>
            <CardDescription>مرور سریع وضعیت فعلی ابزارها و فضای کار شما.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {metrics.map((metric) => (
              <div key={metric.id} className="rounded-[1.75rem] bg-surface p-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-medium text-foreground">{metric.label}</span>
                  <Badge variant="secondary">
                    {metric.used} / {metric.limit}
                  </Badge>
                </div>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">{metric.description}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="usage">
        <TabsList>
          <TabsTrigger value="usage">آمار مصرف</TabsTrigger>
          <TabsTrigger value="subscription">اشتراک</TabsTrigger>
          <TabsTrigger value="security">امنیت</TabsTrigger>
        </TabsList>

        <TabsContent value="usage">
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {metrics.map((metric) => (
              <Card key={metric.id}>
                <CardHeader>
                  <CardTitle className="text-lg">{metric.label}</CardTitle>
                  <CardDescription>{metric.unit}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-semibold text-foreground">{metric.used}</p>
                  <p className="mt-2 text-sm text-muted-foreground">از {metric.limit} قابل استفاده</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="subscription">
          <Card>
            <CardHeader>
              <CardTitle>وضعیت اشتراک</CardTitle>
              <CardDescription>پلن فعلی شما برای کار روزانه با ابزارهای هوش مصنوعی آماده است.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 md:grid-cols-3">
              <div className="rounded-[1.75rem] bg-surface p-5">
                <Badge>{currentPlan.toUpperCase()}</Badge>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">این پلن برای استفاده مستمر از تولید متن، تصویر، ویدیو و ساخت بات مناسب است.</p>
              </div>
              <div className="rounded-[1.75rem] bg-surface p-5">
                <p className="text-3xl font-semibold text-foreground">{user.monthlyCredits - user.creditsUsed}</p>
                <p className="mt-2 text-sm text-muted-foreground">اعتبار باقی‌مانده تا انتهای این دوره</p>
              </div>
              <div className="rounded-[1.75rem] bg-surface p-5">
                <Sparkles className="size-5 text-accent" />
                <p className="mt-3 text-sm leading-7 text-muted-foreground">ساختار اشتراک برای اتصال به صورتحساب، فاکتور و پرداخت واقعی آماده است.</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-xl">
                <ShieldCheck className="size-5 text-accent" />
                جایگاه امنیت و نشست‌ها
              </CardTitle>
              <CardDescription>
                این بخش برای افزودن احراز هویت دومرحله‌ای، نشست‌های فعال، بازیابی رمز و مدیریت دستگاه‌های مجاز رزرو شده است.
              </CardDescription>
            </CardHeader>
          </Card>
        </TabsContent>

      </Tabs>
    </div>
  );
}
