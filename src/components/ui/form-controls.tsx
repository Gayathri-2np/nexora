import * as React from "react";
import { cn } from "@/lib/utils";

const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, type, ...props }, ref) => {
  return (
    <input
      suppressHydrationWarning
      type={type}
      className={cn(
        "flex h-11 w-full rounded-xl border border-[#C7D1E3] bg-[#FBFBFE] px-3.5 py-2 text-sm text-[#11182C] placeholder:text-[#7D8596] transition-colors focus-visible:outline-none focus-visible:border-[#1F6FEB] focus-visible:ring-2 focus-visible:ring-[#1F6FEB]/15 disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      ref={ref}
      {...props}
    />
  );
});
Input.displayName = "Input";

const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => {
  return (
    <textarea
      suppressHydrationWarning
      className={cn(
        "flex min-h-[120px] w-full rounded-xl border border-[#C7D1E3] bg-[#FBFBFE] px-3.5 py-2.5 text-sm text-[#11182C] placeholder:text-[#7D8596] transition-colors focus-visible:outline-none focus-visible:border-[#1F6FEB] focus-visible:ring-2 focus-visible:ring-[#1F6FEB]/15 disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      ref={ref}
      {...props}
    />
  );
});
Textarea.displayName = "Textarea";

const Select = React.forwardRef<
  HTMLSelectElement,
  React.SelectHTMLAttributes<HTMLSelectElement>
>(({ className, children, ...props }, ref) => {
  return (
    <select
      suppressHydrationWarning
      className={cn(
        "flex h-11 w-full rounded-xl border border-[#C7D1E3] bg-[#FBFBFE] px-3.5 py-2 text-sm text-[#11182C] transition-colors focus-visible:outline-none focus-visible:border-[#1F6FEB] focus-visible:ring-2 focus-visible:ring-[#1F6FEB]/15 disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      ref={ref}
      {...props}
    >
      {children}
    </select>
  );
});
Select.displayName = "Select";

export { Input, Textarea, Select };
