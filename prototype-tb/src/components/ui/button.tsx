import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold transition-[transform,background-color,border-color,color,box-shadow] duration-150 ease-out active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-wine focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4E9E5] cursor-pointer",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-on-fill shadow-kartu hover:bg-primary-hover",
        oxblood:
          "bg-primary text-on-fill shadow-kartu hover:bg-primary",
        blush:
          "bg-wine-soft text-ink border border-wine/40 hover:bg-wine-soft/60",
        seafoam:
          "bg-sage-soft text-sage-ink border border-sage/25 hover:bg-sage-soft",
        canopy:
          "bg-sage text-on-fill shadow-kartu hover:bg-sage-hover",
        destructive:
          "bg-plum text-on-fill shadow-kartu hover:bg-plum-hover",
        outline:
          "border border-ink/28 bg-card hover:bg-fill text-ink shadow-[0_1px_2px_rgba(90,49,55,0.05)]",
        secondary:
          "bg-fill text-ink hover:bg-fill",
        ghost: "hover:bg-fill text-ink",
        link: "text-wine-ink underline-offset-4 hover:underline",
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
