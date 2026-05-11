"use client";

import {useEffect} from "react";

import {Button} from "@/components/ui/button";
import {ErrorState} from "@/components/ui/error-state";

export default function AppError({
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
    <main className="container-shell py-10">
      <ErrorState
        title="مشکلی در بارگذاری این بخش رخ داد"
        description="لطفاً دوباره تلاش کنید. اگر خطا ادامه داشت، این بخش برای اتصال به سرویس گزارش خطا آماده است."
        action={
          <Button variant="primary" onClick={reset}>
            تلاش دوباره
          </Button>
        }
      />
    </main>
  );
}
