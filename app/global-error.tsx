"use client";

import {Button} from "@/components/ui/button";
import {ErrorState} from "@/components/ui/error-state";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & {digest?: string};
  reset: () => void;
}) {
  console.error(error);

  return (
    <html lang="fa" dir="rtl">
      <body className="bg-background text-foreground">
        <main className="container-shell py-10">
          <ErrorState
            title="کل برنامه با خطای غیرمنتظره مواجه شد"
            description="این وضعیت به‌عنوان fallback سراسری در نظر گرفته شده است تا تجربه کاربر حتی هنگام خطای ریشه حفظ شود."
            action={
              <Button variant="primary" onClick={reset}>
                بازیابی برنامه
              </Button>
            }
          />
        </main>
      </body>
    </html>
  );
}
