import {create} from "zustand";

import {subscriptions, usageMetrics} from "@/mock";
import type {SubscriptionTier, UsageMetric} from "@/types";
import {useUserStore} from "@/stores/user-store";

interface SubscriptionStore {
  currentPlan: SubscriptionTier;
  metrics: UsageMetric[];
  upgradePlan: (plan: SubscriptionTier) => void;
  consumeUsage: (toolSlug: string, amount: number) => void;
}

export const useSubscriptionStore = create<SubscriptionStore>((set) => ({
  currentPlan: "pro",
  metrics: usageMetrics,
  upgradePlan: (plan) => {
    const selected = subscriptions.find((item) => item.id === plan);
    if (!selected) {
      return;
    }

    useUserStore.getState().setSubscription(plan);
    set({
      currentPlan: plan,
      metrics: [
        {
          ...usageMetrics[0],
          limit: selected.usageLimits.credits,
        },
        {
          ...usageMetrics[1],
          limit: selected.usageLimits.images,
        },
        {
          ...usageMetrics[2],
          limit: selected.usageLimits.videos,
        },
        {
          ...usageMetrics[3],
          limit: selected.usageLimits.chatbots,
        },
      ],
    });
  },
  consumeUsage: (toolSlug, amount) => {
    useUserStore.getState().consumeCredits(amount);
    set((state) => ({
      metrics: state.metrics.map((metric) => {
        if (metric.id === "usage-credits") {
          return {...metric, used: Math.min(metric.limit, metric.used + amount)};
        }

        if (toolSlug === "image-generator" && metric.id === "usage-images") {
          return {...metric, used: Math.min(metric.limit, metric.used + 1)};
        }

        if (toolSlug === "video-generator" && metric.id === "usage-videos") {
          return {...metric, used: Math.min(metric.limit, metric.used + 1)};
        }

        if (toolSlug === "custom-chatbot" && metric.id === "usage-chatbots") {
          return {...metric, used: Math.min(metric.limit, metric.used + 1)};
        }

        return metric;
      }),
    }));
  },
}));
