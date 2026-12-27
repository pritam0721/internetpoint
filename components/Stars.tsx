import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

export function Stars({ value = 5, className }: { value?: number; className?: string }) {
  return (
    <span className="inline-flex gap-0.5" role="img" aria-label={`${value} out of 5 stars`}>
      {[0, 1, 2, 3, 4].map((i) => (
        <span key={i} className={cn("relative size-4", className)}>
          <Star className="absolute inset-0 size-full text-gold/40" aria-hidden />
          <span className="absolute inset-y-0 left-0 overflow-hidden" style={{ width: `${Math.max(0, Math.min(1, value - i)) * 100}%` }}>
            <Star className={cn("size-4 max-w-none fill-gold text-gold", className)} aria-hidden />
          </span>
        </span>
      ))}
    </span>
  );
}
