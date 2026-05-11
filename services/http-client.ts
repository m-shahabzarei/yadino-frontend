import {env} from "@/lib/env";
import type {ApiErrorShape, ApiFailure, ApiMeta, ApiResponse, ApiResult} from "@/types";

interface RequestConfig<T> {
  path: string;
  method?: "GET" | "POST" | "PATCH" | "PUT" | "DELETE";
  body?: unknown;
  mockData?: T;
  delayMs?: number;
  shouldFail?: boolean;
}

function createMeta(): ApiMeta {
  return {
    requestId: `req_${Math.random().toString(36).slice(2, 10)}`,
    servedAt: new Date().toISOString(),
  };
}

export class ApiRequestError extends Error {
  constructor(public readonly payload: ApiErrorShape) {
    super(payload.message);
    this.name = "ApiRequestError";
  }
}

export function createApiSuccess<T>(data: T): ApiResponse<T> {
  return {
    data,
    meta: createMeta(),
    error: null,
  };
}

export function createApiFailure(error: ApiErrorShape): ApiFailure {
  return {
    data: null,
    meta: createMeta(),
    error,
  };
}

export async function request<T>({
  method = "GET",
  path,
  mockData,
  delayMs = 280,
  shouldFail = false,
}: RequestConfig<T>): Promise<ApiResult<T>> {
  await new Promise((resolve) => setTimeout(resolve, delayMs));

  if (shouldFail) {
    return createApiFailure({
      code: "MOCK_REQUEST_FAILED",
      message: `درخواست ${method} برای ${path} با خطا مواجه شد.`,
      status: 500,
      details: {baseUrl: env.apiBaseUrl},
    });
  }

  if (typeof mockData !== "undefined") {
    return createApiSuccess(mockData);
  }

  return createApiFailure({
    code: "NO_MOCK_DATA",
    message: `برای مسیر ${path} داده آزمایشی تعریف نشده است.`,
    status: 500,
    details: {baseUrl: env.apiBaseUrl},
  });
}

export async function unwrapRequest<T>(promise: Promise<ApiResult<T>>): Promise<T> {
  const result = await promise;

  if (result.error) {
    throw new ApiRequestError(result.error);
  }

  return result.data;
}
