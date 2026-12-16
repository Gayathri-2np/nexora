import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1 text-xs font-semibold transition-colors",
  {
    variants: {
      variant: {
        blue: "border-[#1F6FEB]/20 bg-[#DCE9FC] text-[#1E488F]",
        violet: "border-[#7638E8]/20 bg-[#EFE8FD] text-[#5B21B6]",
        subtle: "border-[#DCE2EE] bg-[#EFF3FA] text-[#1F6FEB]",
        neutral: "border-[#DCE2EE] bg-white text-[#5F6676]",
      },
    },
    defaultVariants: {
      variant: "blue",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
