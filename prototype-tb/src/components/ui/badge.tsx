import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold tracking-tight transition-colors whitespace-nowrap",
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary text-on-fill",
        secondary: "border-transparent bg-fill text-ink",
        outline: "border-ink/22 text-ink bg-card",
        safe: "border-sage/28 bg-sage-soft text-sage-ink",
        canopy: "border-olive/28 bg-olive-soft text-olive-ink",
        caution: "border-ochre/32 bg-ochre-soft text-ochre-ink",
        danger: "border-coral/30 bg-wine-soft text-wine-ink",
        stop: "border-plum/30 bg-plum-soft text-plum-ink",
        gate: "border-wine/28 bg-wine-soft text-ink",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
