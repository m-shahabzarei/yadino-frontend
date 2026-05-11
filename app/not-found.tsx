import Link from "next/link";

import {Button} from "@/components/ui/button";
import {ErrorState} from "@/components/ui/error-state";

export default function NotFound() {
  return (
    <main className="container-shell py-10">
      <ErrorState
        title="صفحه موردنظر پیدا نشد"
        description="ممکن است آدرس تغییر کرده باشد یا این بخش هنوز به‌صورت عمومی منتشر نشده باشد."
        action={
          <Button asChild variant="primary">
            <Link href="/">بازگشت به خانه</Link>
          </Button>
        }
      />
    </main>
  );
}
