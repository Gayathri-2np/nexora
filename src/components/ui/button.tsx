import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F6FEB]/50 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
  {
    variants: {
      variant: {
        primary:
          "bg-[#1F6FEB] text-white shadow-sm hover:bg-[#195CC6] hover:shadow-md",
        gradient:
          "bg-gradient-to-r from-[#1F6FEB] to-[#7638E8] text-white shadow-sm hover:brightness-95 hover:shadow-md",
        outline:
          "border border-[#C7D1E3] bg-white text-[#11182C] hover:border-[#1F6FEB] hover:text-[#1F6FEB]",
        ghost:
          "text-[#2A3348] hover:text-[#1F6FEB] hover:bg-[#EFF3FA]",
        darkOutline:
          "border border-white/25 bg-white/5 text-white hover:border-white/50 hover:bg-white/10",
      },
      size: {
        default: "h-11 px-6 py-2.5",
        sm: "h-9 px-4 text-xs",
        lg: "h-12 px-7 text-sm sm:text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        suppressHydrationWarning
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
