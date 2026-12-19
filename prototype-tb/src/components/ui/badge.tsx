import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold tracking-tight transition-colors whitespace-nowrap",
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary text-primary-foreground",
        secondary: "border-transparent bg-secondary text-secondary-foreground",
        outline: "border-[#063B4D]/12 text-[#063B4D] bg-white/90",
        safe: "border-[#0A8F9D]/25 bg-[#A6E3E0]/35 text-[#063B4D]",
        canopy: "border-[#6B8F3D]/25 bg-[#6B8F3D]/14 text-[#3F5821]",
        caution: "border-[#D98A3A]/30 bg-[#D98A3A]/15 text-[#8A5016]",
        danger: "border-[#C65A4B]/30 bg-[#F6B7B4]/38 text-[#8D3428]",
        stop: "border-[#B8227B]/30 bg-[#B8227B]/12 text-[#8E165D]",
        gate: "border-[#063B4D]/22 bg-[#A6E3E0]/50 text-[#063B4D]",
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
