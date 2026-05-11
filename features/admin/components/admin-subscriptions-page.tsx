"use client";

import {useEffect, useState} from "react";
import {BarChart3, CreditCard, Sparkles} from "lucide-react";

import {Badge} from "@/components/ui/badge";
import {Button} from "@/components/ui/button";
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from "@/components/ui/card";
import {ErrorState} from "@/components/ui/error-state";
import {Input} from "@/components/ui/input";
import {Skeleton} from "@/components/ui/skeleton";
import {Textarea} from "@/components/ui/textarea";
import {listAdminSubscriptions, updateAdminSubscriptionPlan} from "@/services/api";
import {useToastStore} from "@/stores/toast-store";
import type {SubscriptionAnalytics, SubscriptionPlan, SubscriptionTier} from "@/types";

export function AdminSubscriptionsPage() {
  const pushToast = useToastStore((state) => state.pushToast);
  const [plans, setPlans] = useState<SubscriptionPlan[]>([]);
  const [analytics, setAnalytics] = useState<SubscriptionAnalytics[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [savingPlanId, setSavingPlanId] = useState<SubscriptionTier | null>(null);

  useEffect(() => {
    let active = true;

    listAdminSubscriptions()
      .then((payload) => {
        if (!active) {
          return;
        }
        setPlans(payload.plans);
        setAnalytics(payload.analytics);
      })
      .catch((reason) => {
        if (!active) {
          return;
        }
        setError(reason instanceof Error ? reason.message : "خطا در دریافت اشتراک‌ها");
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  function updatePlanField(planId: SubscriptionTier, updater: (plan: SubscriptionPlan) => SubscriptionPlan) {
    setPlans((current) => current.map((plan) => (plan.id === planId ? updater(plan) : plan)));
  }

  async function handleSave(plan: SubscriptionPlan) {
    setSavingPlanId(plan.id);
    try {
      await updateAdminSubscriptionPlan(plan);
      pushToast({
        title: `پلن ${plan.name} ذخیره شد`,
        description: "تغییرات به‌صورت نمایشی ذخیره شد و برای اتصال به API واقعی آماده است.",
        variant: "success",
      });
    } catch (reason) {
      pushToast({
        title: "ذخیره‌سازی ناموفق بود",
        description: reason instanceof Error ? reason.message : "خطای نامشخص",
        variant: "error",
      });
    } finally {
      setSavingPlanId(null);
    }
  }

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight text-foreground">مدیریت اشتراک‌ها</h1>
        <p className="max-w-3xl text-base leading-8 text-muted-foreground">
          قیمت، محدودیت‌ها، ویژگی‌ها و شاخص‌های اصلی پلن‌های Plus، Pro و Expert را در یک نمای مدیریتی و واکنش‌گرا کنترل کنید.
        </p>
      </div>

      {loading ? (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          <Skeleton className="h-28 w-full rounded-[2rem]" />
          <Skeleton className="h-28 w-full rounded-[2rem]" />
          <Skeleton className="h-28 w-full rounded-[2rem]" />
          <Skeleton className="h-28 w-full rounded-[2rem]" />
        </div>
      ) : error ? (
        <ErrorState title="دریافت داده‌های اشتراک ناموفق بود" description={error} />
      ) : (
        <>
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {analytics.map((item) => (
              <Card key={item.label}>
                <CardHeader>
                  <CardDescription>{item.label}</CardDescription>
                  <CardTitle className="text-3xl">{item.value}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-7 text-muted-foreground">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid w-full gap-6 xl:grid-cols-1">
            <div className="grid gap-6 lg:grid-cols-3">
              {plans.map((plan) => (
                <Card key={plan.id} className={plan.highlight ? "border-accent bg-white shadow-[0_28px_90px_-42px_rgba(99,102,241,0.35)]" : "bg-white/95"}>
                  <CardHeader>
                    <div className="flex items-center justify-between gap-3">
                      <CardTitle>{plan.name}</CardTitle>
                      {plan.highlight ? <Badge>اصلی</Badge> : <Badge variant="secondary">قابل ویرایش</Badge>}
                    </div>
                    <CardDescription className="leading-7">{plan.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-5">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">قیمت ماهانه</label>
                      <Input
                        type="number"
                        value={plan.priceMonthly}
                        onChange={(event) => updatePlanField(plan.id, (current) => ({...current, priceMonthly: Number(event.target.value)}))}
                        aria-label={`قیمت ماهانه پلن ${plan.name}`}
                      />
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2">
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-foreground">اعتبار</label>
                        <Input
                          type="number"
                          value={plan.usageLimits.credits}
                          onChange={(event) => updatePlanField(plan.id, (current) => ({...current, usageLimits: {...current.usageLimits, credits: Number(event.target.value)}}))}
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-foreground">تصویر</label>
                        <Input
                          type="number"
                          value={plan.usageLimits.images}
                          onChange={(event) => updatePlanField(plan.id, (current) => ({...current, usageLimits: {...current.usageLimits, images: Number(event.target.value)}}))}
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-foreground">ویدیو</label>
                        <Input
                          type="number"
                          value={plan.usageLimits.videos}
                          onChange={(event) => updatePlanField(plan.id, (current) => ({...current, usageLimits: {...current.usageLimits, videos: Number(event.target.value)}}))}
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-foreground">چت‌بات</label>
                        <Input
                          type="number"
                          value={plan.usageLimits.chatbots}
                          onChange={(event) => updatePlanField(plan.id, (current) => ({...current, usageLimits: {...current.usageLimits, chatbots: Number(event.target.value)}}))}
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">ویژگی‌ها</label>
                      <Textarea
                        className="min-h-36"
                        value={plan.features.join("\n")}
                        onChange={(event) =>
                          updatePlanField(plan.id, (current) => ({
                            ...current,
                            features: event.target.value.split("\n").map((item) => item.trim()).filter(Boolean),
                          }))
                        }
                      />
                    </div>
                    <Button
                      variant="primary"
                      className="w-full"
                      disabled={savingPlanId === plan.id}
                      onClick={() => handleSave(plan)}
                    >
                      {savingPlanId === plan.id ? "در حال ذخیره..." : `ذخیره پلن ${plan.name}`}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
