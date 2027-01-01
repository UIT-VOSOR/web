"use client";

import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox";

import { Icon } from "@/components/common/icon";
import { cn } from "@/lib/utils";

function Checkbox({
  className,
  ...props
}: Omit<CheckboxPrimitive.Root.Props, "className"> & { className?: string }) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(
        "flex size-5 shrink-0 cursor-pointer items-center justify-center rounded-[6px] border-[1.5px] border-border-control bg-surface-card text-surface-card focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action-primary aria-invalid:border-status-live data-checked:border-action-primary data-checked:bg-action-primary data-disabled:cursor-not-allowed data-disabled:opacity-50",
        className,
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator className="flex">
        <Icon name="check-sm" />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );
}

export { Checkbox };
