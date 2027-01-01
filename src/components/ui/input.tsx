import { Input as InputPrimitive } from "@base-ui/react/input";
import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

function Input({ className, ...props }: ComponentProps<"input">) {
  return (
    <InputPrimitive
      data-slot="input"
      className={cn(
        "h-[46px] w-full min-w-0 rounded-control border border-border-control bg-surface-card px-[18px] text-body text-text-primary outline-none placeholder:text-text-muted focus-visible:border-action-primary focus-visible:ring-1 focus-visible:ring-action-primary disabled:cursor-not-allowed disabled:bg-surface-subtle disabled:text-text-muted aria-invalid:border-status-live aria-invalid:focus-visible:ring-status-live",
        "[&::-webkit-calendar-picker-indicator]:size-[18px] [&::-webkit-calendar-picker-indicator]:cursor-pointer [&::-webkit-calendar-picker-indicator]:bg-[url(/icons/calendar.svg)] [&::-webkit-calendar-picker-indicator]:bg-size-[13.8px_14.55px] [&::-webkit-calendar-picker-indicator]:bg-center [&::-webkit-calendar-picker-indicator]:bg-no-repeat [&::-webkit-calendar-picker-indicator]:p-0",
        className,
      )}
      {...props}
    />
  );
}

export { Input };
