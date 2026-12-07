import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium transition-colors whitespace-nowrap",
  {
    variants: {
      variant: {
        default: "border-transparent bg-[var(--primary)] text-[var(--primary-foreground)]",
        secondary: "border-transparent bg-[var(--secondary)] text-[var(--secondary-foreground)]",
        outline: "border-[var(--border)] text-[var(--foreground)] bg-white/80",
        safe: "border-[#1f7a6e]/25 bg-[#1f7a6e]/10 text-[#115e59]",
        caution: "border-[#ca8a04]/30 bg-[#fef9c3] text-[#854d0e]",
        danger: "border-[#ea580c]/30 bg-[#ffedd5] text-[#9a3412]",
        stop: "border-[#b91c1c]/30 bg-[#fee2e2] text-[#991b1b]",
        gate: "border-[#1e40af]/30 bg-[#dbeafe] text-[#1e3a8a]",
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
