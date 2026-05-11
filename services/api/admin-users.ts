import {adminUsers} from "@/mock/admin-users";
import {request, unwrapRequest} from "@/services/http-client";
import type {AdminUser, AdminUsersPayload, AdminUsersQuery, PaginatedData} from "@/types";

function buildFilters() {
  return {
    statuses: [
      {label: "همه وضعیت‌ها", value: "all" as const},
      {label: "فعال", value: "active" as const},
      {label: "در انتظار", value: "pending" as const},
      {label: "تعلیق‌شده", value: "suspended" as const},
    ],
    subscriptions: [
      {label: "همه پلن‌ها", value: "all" as const},
      {label: "Plus", value: "plus" as const},
      {label: "Pro", value: "pro" as const},
      {label: "Expert", value: "expert" as const},
    ],
  };
}

function paginate<T>(items: T[], page: number, pageSize: number): PaginatedData<T> {
  const totalItems = items.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const safePage = Math.min(Math.max(page, 1), totalPages);
  const start = (safePage - 1) * pageSize;

  return {
    items: items.slice(start, start + pageSize),
    page: safePage,
    pageSize,
    totalItems,
    totalPages,
  };
}

export async function listAdminUsers(query: AdminUsersQuery) {
  const normalizedSearch = query.search.trim().toLowerCase();

  const filtered = adminUsers.filter((user) => {
    const matchesSearch =
      !normalizedSearch ||
      user.fullName.toLowerCase().includes(normalizedSearch) ||
      user.email.toLowerCase().includes(normalizedSearch) ||
      user.role.toLowerCase().includes(normalizedSearch);
    const matchesStatus = query.status === "all" || user.status === query.status;
    const matchesSubscription = query.subscription === "all" || user.subscription === query.subscription;

    return matchesSearch && matchesStatus && matchesSubscription;
  });

  const payload = {
    users: paginate(filtered, query.page, query.pageSize),
    filters: buildFilters(),
  };

  return unwrapRequest(
    request<{users: PaginatedData<AdminUser>; filters: AdminUsersPayload["filters"]}>({
      path: "/admin/users",
      mockData: payload,
      delayMs: 220,
    })
  );
}
