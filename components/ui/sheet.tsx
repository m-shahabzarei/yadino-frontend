"use client";

import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import {cva, type VariantProps} from "class-variance-authority";
import {X} from "lucide-react";

import {cn} from "@/lib/utils";

const sheetVariants = cva(
  "fixed z-50 bg-white p-6 shadow-[0_32px_80px_-32px_rgba(15,23,42,0.4)] transition ease-in-out",
  {
    variants: {
      side: {
        top: "inset-x-0 top-0 border-b border-border rounded-b-3xl",
        bottom: "inset-x-0 bottom-0 border-t border-border rounded-t-3xl",
        left: "inset-y-0 left-0 h-full w-[88vw] max-w-sm border-r border-border",
        right: "inset-y-0 right-0 h-full w-[88vw] max-w-sm border-l border-border",
      },
    },
    defaultVariants: {
      side: "right",
    },
  }
);

function Sheet(props: React.ComponentProps<typeof DialogPrimitive.Root>) {
  return <DialogPrimitive.Root {...props} />;
}

function SheetTrigger(props: React.ComponentProps<typeof DialogPrimitive.Trigger>) {
  return <DialogPrimitive.Trigger {...props} />;
}

function SheetClose(props: React.ComponentProps<typeof DialogPrimitive.Close>) {
  return <DialogPrimitive.Close {...props} />;
}

function SheetPortal(props: React.ComponentProps<typeof DialogPrimitive.Portal>) {
  return <DialogPrimitive.Portal {...props} />;
}

function SheetOverlay({className, ...props}: React.ComponentProps<typeof DialogPrimitive.Overlay>) {
  return <DialogPrimitive.Overlay className={cn("fixed inset-0 z-50 bg-slate-950/35 backdrop-blur-sm", className)} {...props} />;
}

function SheetContent({
  className,
  children,
  side = "right",
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Content> & VariantProps<typeof sheetVariants>) {
  return (
    <SheetPortal>
      <SheetOverlay />
      <DialogPrimitive.Content className={cn(sheetVariants({side}), className)} {...props}>
        {children}
        <DialogPrimitive.Close className="absolute left-4 top-4 rounded-full p-2 text-muted-foreground transition hover:bg-surface hover:text-foreground">
          <X className="size-4" />
          <span className="sr-only">بستن</span>
        </DialogPrimitive.Close>
      </DialogPrimitive.Content>
    </SheetPortal>
  );
}

function SheetHeader({className, ...props}: React.ComponentProps<"div">) {
  return <div className={cn("flex flex-col gap-2 text-right", className)} {...props} />;
}

function SheetTitle({className, ...props}: React.ComponentProps<typeof DialogPrimitive.Title>) {
  return <DialogPrimitive.Title className={cn("text-lg font-semibold", className)} {...props} />;
}

function SheetDescription({className, ...props}: React.ComponentProps<typeof DialogPrimitive.Description>) {
  return <DialogPrimitive.Description className={cn("text-sm text-muted-foreground", className)} {...props} />;
}

export {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetOverlay,
  SheetPortal,
  SheetTitle,
  SheetTrigger,
};
