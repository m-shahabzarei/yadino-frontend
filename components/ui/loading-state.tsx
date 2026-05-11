import {LoaderCircle} from "lucide-react";

import {cn} from "@/lib/utils";

interface LoadingStateProps {
  title?: string;
  description?: string;
  className?: string;
}

export function LoadingState({
  title = "در حال بارگذاری",
  description = "لطفاً چند لحظه صبر کنید.",
  className,
}: LoadingStateProps) {
  return (
    <div className={cn("flex min-h-56 flex-col items-center justify-center rounded-3xl border border-border bg-white p-8 text-center", className)}>
      <div className="mb-4 rounded-2xl bg-accent/10 p-4 text-accent">
        <LoaderCircle className="size-6 animate-spin" />
      </div>
      <h3 className="text-lg font-semibold text-foreground">{title}</h3>
      <p className="mt-2 text-sm text-muted-foreground">{description}</p>
    </div>
  );
}
