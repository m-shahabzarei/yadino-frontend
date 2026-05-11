"use client";

import {AnimatePresence, motion} from "framer-motion";
import {CheckCircle2, Info, X, XCircle} from "lucide-react";

import {Button} from "@/components/ui/button";
import {cn} from "@/lib/utils";
import {useToastStore} from "@/stores/toast-store";

const variantStyles = {
  success: {
    wrapper: "border-emerald-100 bg-white",
    icon: "bg-emerald-50 text-emerald-600",
    Icon: CheckCircle2,
  },
  error: {
    wrapper: "border-rose-100 bg-white",
    icon: "bg-rose-50 text-rose-600",
    Icon: XCircle,
  },
  info: {
    wrapper: "border-border bg-white",
    icon: "bg-accent/10 text-accent",
    Icon: Info,
  },
};

export function Toaster() {
  const toasts = useToastStore((state) => state.toasts);
  const dismissToast = useToastStore((state) => state.dismissToast);

  return (
    <div className="pointer-events-none fixed inset-x-4 top-4 z-[100] flex flex-col gap-3 sm:left-auto sm:right-4 sm:w-full sm:max-w-sm">
      <AnimatePresence>
        {toasts.map((toast) => {
          const variant = variantStyles[toast.variant ?? "info"];
          const Icon = variant.Icon;

          return (
            <motion.div
              key={toast.id}
              initial={{opacity: 0, y: -14, scale: 0.98}}
              animate={{opacity: 1, y: 0, scale: 1}}
              exit={{opacity: 0, y: -12, scale: 0.98}}
              className={cn(
                "pointer-events-auto rounded-[1.75rem] border p-4 shadow-[0_24px_60px_-28px_rgba(15,23,42,0.24)]",
                variant.wrapper
              )}
              role="status"
              aria-live="polite"
            >
              <div className="flex items-start gap-3">
                <div className={cn("flex size-10 shrink-0 items-center justify-center rounded-2xl", variant.icon)}>
                  <Icon className="size-5" />
                </div>
                <div className="min-w-0 flex-1 space-y-1">
                  <p className="text-sm font-semibold text-foreground">{toast.title}</p>
                  {toast.description ? <p className="text-xs leading-6 text-muted-foreground">{toast.description}</p> : null}
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="size-8 rounded-full"
                  aria-label="بستن اعلان"
                  onClick={() => dismissToast(toast.id)}
                >
                  <X className="size-4" />
                </Button>
              </div>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
