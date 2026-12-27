import * as React from "react";
import { cn } from "@/lib/utils";

/** Dark slate glass with a cyan glow tucked into the top-left corner. */
function Card({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("glass rounded-2xl", className)} {...props} />;
}

export { Card };
