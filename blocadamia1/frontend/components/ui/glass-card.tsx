import * as React from "react";
import { cn } from "@/lib/utils";

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {}

export const GlassCard = React.forwardRef<HTMLDivElement, GlassCardProps>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "backdrop-blur-xl bg-white/60 border border-white/30 shadow-[var(--elevation-1)] rounded-2xl hover:shadow-[var(--elevation-2)] transition-shadow",
        className
      )}
      {...props}
    />
  )
);
GlassCard.displayName = "GlassCard";
