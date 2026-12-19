import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold transition-[transform,background-color,border-color,color,box-shadow] duration-150 ease-out active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-[#84363C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4E9E5] cursor-pointer",
  {
    variants: {
      variant: {
        default:
          "bg-[#964848] text-white shadow-[0_6px_16px_-6px_rgba(150,72,72,0.5)] hover:bg-[#84363C]",
        oxblood:
          "bg-[#5A3137] text-white shadow-[0_6px_16px_-6px_rgba(90,49,55,0.45)] hover:bg-[#3B1B22]",
        blush:
          "bg-[#FDE3E4] text-[#3B1B22] border border-[#D1838E]/40 hover:bg-[#FDB3B6]/60",
        seafoam:
          "bg-[#EBF5F1] text-[#1D5245] border border-[#286B5A]/25 hover:bg-[#D8ECE4]",
        canopy:
          "bg-[#286B5A] text-white shadow-[0_6px_16px_-6px_rgba(40,107,90,0.42)] hover:bg-[#1D5245]",
        destructive:
          "bg-[#862B62] text-white shadow-[0_6px_16px_-6px_rgba(134,43,98,0.42)] hover:bg-[#6B1F4D]",
        outline:
          "border border-[#5A3137]/28 bg-[#FFFDFC] hover:bg-[#EFE2DD] text-[#3B1B22] shadow-[0_1px_2px_rgba(90,49,55,0.05)]",
        secondary:
          "bg-[#EFE2DD] text-[#3B1B22] hover:bg-[#E5D3CC]",
        ghost: "hover:bg-[#EFE2DD] text-[#3B1B22]",
        link: "text-[#84363C] underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 px-4.5 py-2",
        sm: "h-8.5 px-3.5 text-xs",
        lg: "h-11 px-6 text-sm",
        icon: "size-10 rounded-xl",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
