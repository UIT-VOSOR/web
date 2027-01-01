import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

function Textarea({ className, ...props }: ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "min-h-[104px] w-full rounded-panel border border-border-control bg-surface-card px-[18px] py-3 text-body text-text-primary outline-none placeholder:text-text-muted focus-visible:border-action-primary focus-visible:ring-1 focus-visible:ring-action-primary disabled:cursor-not-allowed disabled:bg-surface-subtle disabled:text-text-muted aria-invalid:border-status-live aria-invalid:focus-visible:ring-status-live",
        className,
      )}
      {...props}
    />
  );
}

export { Textarea };
