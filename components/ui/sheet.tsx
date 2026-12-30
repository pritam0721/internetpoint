"use client";
import * as React from "react";
import { Dialog as SheetPrimitive } from "radix-ui";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

const Sheet = SheetPrimitive.Root;
const SheetTrigger = SheetPrimitive.Trigger;
const SheetTitle = SheetPrimitive.Title;

function SheetContent({ className, children, closeLabel = "Close menu", ...props }: React.ComponentProps<typeof SheetPrimitive.Content> & { closeLabel?: string }) {
  return (
    <SheetPrimitive.Portal>
      <SheetPrimitive.Overlay className="sheet-overlay fixed inset-0 z-50 bg-black/70" />
      <SheetPrimitive.Content
        aria-describedby={undefined}
        className={cn("sheet-bottom fixed inset-x-0 bottom-0 z-50 mx-auto flex max-h-[92svh] max-w-lg flex-col overflow-y-auto rounded-t-3xl border border-cyan/25 bg-surface p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]", className)}
        {...props}
      >
        {children}
        <SheetPrimitive.Close className="absolute top-3 right-3 grid size-11 cursor-pointer place-items-center rounded-full outline-none hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-white">
          <X className="size-6" aria-hidden />
          <span className="sr-only">{closeLabel}</span>
        </SheetPrimitive.Close>
      </SheetPrimitive.Content>
    </SheetPrimitive.Portal>
  );
}

export { Sheet, SheetTrigger, SheetContent, SheetTitle };
