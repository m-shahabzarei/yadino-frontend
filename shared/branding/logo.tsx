import {Sparkles} from "lucide-react";
import Link from "next/link";

import {cn} from "@/lib/utils";

interface LogoProps {
  className?: string;
  href?: string;
}

export function Logo({className}: LogoProps) {
  return (
    <div  className={cn("inline-flex items-center gap-3", className)}>
      <span className="flex size-11 items-center justify-center rounded-2xl bg-gradient-to-br from-accent to-accent-strong text-white shadow-lg shadow-accent/25">
        <Sparkles className="size-5" />
      </span>
      <span className="flex flex-col items-start">
        <span className="text-lg font-semibold tracking-tight text-foreground">یادینو</span>
        <span className="text-xs text-muted-foreground whitespace-pre">Yadino AI Workspace</span>
      </span>
    </div>
  );
}
