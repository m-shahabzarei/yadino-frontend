import {AlertTriangle} from "lucide-react";

import {cn} from "@/lib/utils";

interface ErrorStateProps {
  title: string;
  description: string;
  className?: string;
  action?: React.ReactNode;
}

export function ErrorState({title, description, className, action}: ErrorStateProps) {
  return (
    <div
      className={cn(
        "flex min-h-64 flex-col items-center justify-center rounded-[2rem] border border-rose-100 bg-white px-6 py-10 text-center shadow-[0_18px_50px_-28px_rgba(15,23,42,0.18)]",
        className
      )}
      role="alert"
      aria-live="polite"
    >
      <div className="mb-4 flex size-14 items-center justify-center rounded-3xl bg-rose-50 text-rose-500">
        <AlertTriangle className="size-6" />
      </div>
      <h2 className="text-xl font-semibold text-foreground">{title}</h2>
      <p className="mt-3 max-w-xl text-sm leading-7 text-muted-foreground">{description}</p>
      {action ? <div className="mt-6">{action}</div> : null}
    </div>
  );
}
