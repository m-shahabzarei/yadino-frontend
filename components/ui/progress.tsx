import {cn} from "@/lib/utils";

interface ProgressProps {
  value: number;
  className?: string;
  indicatorClassName?: string;
}

export function Progress({value, className, indicatorClassName}: ProgressProps) {
  return (
    <div className={cn("h-2.5 w-full overflow-hidden rounded-full bg-surface", className)}>
      <div
        className={cn("h-full rounded-full bg-gradient-to-l from-accent to-accent-strong transition-[width] duration-500", indicatorClassName)}
        style={{width: `${Math.max(0, Math.min(100, value))}%`}}
      />
    </div>
  );
}
