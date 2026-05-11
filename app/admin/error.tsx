"use client";

import {useEffect} from "react";

import {Button} from "@/components/ui/button";
import {ErrorState} from "@/components/ui/error-state";

export default function AdminError({
  error,
  reset,
}: {
  error: Error & {digest?: string};
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <ErrorState
      title="پنل مدیریت با خطا مواجه شد"
      description="در این نما داده‌ها و عملیات مدیریتی به‌صورت ایمن fallback شده‌اند. لطفاً دوباره تلاش کنید."
      action={
        <Button variant="primary" onClick={reset}>
          بارگذاری مجدد
        </Button>
      }
    />
  );
}
