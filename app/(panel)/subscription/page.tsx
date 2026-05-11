"use client";

import {Check, Crown, Sparkles, Zap} from "lucide-react";

import {Badge} from "@/components/ui/badge";
import {Button} from "@/components/ui/button";
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from "@/components/ui/card";
import {subscriptions} from "@/mock";
import {formatPrice} from "@/lib/utils";
import {useSubscriptionStore} from "@/stores/subscription-store";
import {useUserStore} from "@/stores/user-store";

export default function SubscriptionPage() {
  const user = useUserStore((state) => state.user);
  const currentPlan = useSubscriptionStore((state) => state.currentPlan);
  const metrics = useSubscriptionStore((state) => state.metrics);
  const upgradePlan = useSubscriptionStore((state) => state.upgradePlan);

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight text-foreground">اشتراک</h1>
        <p className="max-w-2xl text-base leading-8 text-muted-foreground">
          پلن فعلی، ظرفیت باقی‌مانده و مسیر ارتقا برای رشد استفاده از ابزارهای هوش مصنوعی یادینو.
        </p>
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        {subscriptions.map((plan) => {
          const isCurrent = plan.id === currentPlan;

          return (
            <Card key={plan.id} className={plan.highlight ? "border-accent bg-white shadow-[0_28px_90px_-42px_rgba(99,102,241,0.35)]" : "bg-white/95"}>
              <CardHeader>
                <div className="flex items-center justify-between gap-3">
                  <CardTitle>{plan.name}</CardTitle>
                  {isCurrent ? <Badge>پلن فعلی</Badge> : <Badge variant="secondary">ارتقا</Badge>}
                </div>
                <CardDescription className="leading-7">{plan.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="text-3xl font-semibold text-foreground">
                  {formatPrice(plan.priceMonthly)} تومان
                  <span className="mr-2 text-sm font-normal text-muted-foreground">/ ماه</span>
                </div>
                <div className="grid gap-3">
                  <div className="rounded-2xl bg-surface px-4 py-3 text-sm text-muted-foreground">
                    {plan.usageLimits.credits} اعتبار ماهانه
                  </div>
                  <div className="rounded-2xl bg-surface px-4 py-3 text-sm text-muted-foreground">
                    {plan.usageLimits.images} خروجی تصویر
                  </div>
                  <div className="rounded-2xl bg-surface px-4 py-3 text-sm text-muted-foreground">
                    {plan.usageLimits.videos} خروجی ویدیو
                  </div>
                  <div className="rounded-2xl bg-surface px-4 py-3 text-sm text-muted-foreground">
                    {plan.usageLimits.chatbots} چت‌بات اختصاصی
                  </div>
                </div>
                <ul className="space-y-3 text-sm text-muted-foreground">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 rounded-2xl bg-white px-4 py-3 shadow-sm">
                      <Check className="mt-1 size-4 text-accent" />
                      <span className="leading-7">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  variant={isCurrent ? "secondary" : "primary"}
                  className="w-full"
                  onClick={() => upgradePlan(plan.id)}
                >
                  {isCurrent ? "در حال استفاده" : plan.ctaLabel}
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
