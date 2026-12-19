import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold tracking-tight transition-colors whitespace-nowrap",
  {
    variants: {
      variant: {
        default: "border-transparent bg-[#964848] text-white",
        secondary: "border-transparent bg-[#EFE2DD] text-[#3B1B22]",
        outline: "border-[#5A3137]/22 text-[#3B1B22] bg-[#FFFDFC]",
        safe: "border-[#286B5A]/28 bg-[#EBF5F1] text-[#1D5245]",
        canopy: "border-[#567832]/28 bg-[#EFF4E8] text-[#3B5420]",
        caution: "border-[#C97F2E]/32 bg-[#FBF2E3] text-[#7A4610]",
        danger: "border-[#C94D54]/30 bg-[#FEF3F3] text-[#84363C]",
        stop: "border-[#862B62]/30 bg-[#F8EAF3] text-[#6B1F4D]",
        gate: "border-[#964848]/28 bg-[#FDE3E4] text-[#3B1B22]",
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
