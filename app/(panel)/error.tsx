"use client";

import {useEffect} from "react";

import {Button} from "@/components/ui/button";
import {ErrorState} from "@/components/ui/error-state";

export default function PanelError({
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
      title="پنل کاربری با خطا مواجه شد"
      description="این fallback برای حفظ تجربه کاربر در جریان‌های ابزار و تنظیمات در نظر گرفته شده است."
      action={
        <Button variant="primary" onClick={reset}>
          تلاش دوباره
        </Button>
      }
    />
  );
}
