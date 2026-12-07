import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 cursor-pointer",
  {
    variants: {
      variant: {
        default: "bg-[#0A8F9D] text-white shadow-xs hover:bg-[#063B4D]",
        seafoam: "bg-[#A6E3E0] text-[#063B4D] shadow-xs hover:bg-[#4CC6C3]",
        canopy: "bg-[#6B8F3D] text-white shadow-xs hover:bg-[#55742E]",
        destructive: "bg-[#B8227B] text-white shadow-xs hover:bg-[#931861]",
        outline:
          "border border-[#063B4D]/14 bg-white/95 hover:bg-[#ECF5F4] text-[#063B4D] shadow-[0_1px_2px_rgba(6,59,77,0.04)]",
        secondary: "bg-[#ECF5F4] text-[#063B4D] hover:bg-[#DDF0EE]",
        ghost: "hover:bg-[#ECF5F4] text-[#063B4D]",
        link: "text-[#0A8F9D] underline-offset-4 hover:underline",
      },
      size: {
        default: "h-9.5 px-4.5 py-2",
        sm: "h-8.5 px-3.5 text-xs",
        lg: "h-11 px-6 text-sm",
        icon: "size-9",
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
