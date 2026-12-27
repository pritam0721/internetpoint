import * as React from "react";
import { Slot } from "radix-ui";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex min-h-11 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full text-base font-semibold whitespace-nowrap transition-[box-shadow,background-color,border-color,transform] duration-200 outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-ink active:scale-[0.98] [&_svg]:size-5 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-cyan text-ink hover:shadow-[0_0_28px_rgba(0,229,255,0.55)]",
        gold: "border-2 border-gold text-gold hover:bg-gold/10 hover:shadow-[0_0_24px_rgba(253,224,104,0.3)]",
        outline: "border border-cyan/30 text-white hover:border-cyan hover:bg-cyan/10",
        ghost: "text-white hover:bg-white/10",
      },
      size: { default: "px-5", lg: "min-h-14 px-7 text-lg", icon: "size-11" },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
);

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> & VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "button";
  return <Comp className={cn(buttonVariants({ variant, size, className }))} {...props} />;
}

export { Button, buttonVariants };
