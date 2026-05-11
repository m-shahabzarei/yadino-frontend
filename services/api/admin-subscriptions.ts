import {subscriptionAnalytics, subscriptions} from "@/mock";
import {request, unwrapRequest} from "@/services/http-client";
import type {SubscriptionAnalytics, SubscriptionPlan} from "@/types";

interface SubscriptionsPayload {
  plans: SubscriptionPlan[];
  analytics: SubscriptionAnalytics[];
}

export async function listAdminSubscriptions() {
  return unwrapRequest(
    request<SubscriptionsPayload>({
      path: "/admin/subscriptions",
      mockData: {
        plans: subscriptions,
        analytics: subscriptionAnalytics,
      },
      delayMs: 240,
    })
  );
}

export async function updateAdminSubscriptionPlan(plan: SubscriptionPlan) {
  return unwrapRequest(
    request<SubscriptionPlan>({
      path: `/admin/subscriptions/${plan.id}`,
      method: "PATCH",
      mockData: plan,
      delayMs: 260,
    })
  );
}
