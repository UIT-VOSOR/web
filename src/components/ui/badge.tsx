import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex w-fit shrink-0 items-center rounded-pill px-[11px] py-[3px] text-small font-semibold whitespace-nowrap",
  {
    variants: {
      variant: {
        pending: "bg-status-pending-bg text-status-pending-text",
        signed: "bg-status-signed-bg text-status-signed-text",
        success: "bg-status-success-bg text-status-success-text",
        neutral: "bg-status-neutral-bg text-status-neutral-text",
        warning: "bg-status-warning-bg text-status-warning-text",
        danger: "bg-status-danger-bg text-status-danger-text",
        live: "bg-status-live text-surface-card",
        info: "bg-surface-volunteer text-action-primary",
        sponsor: "bg-surface-sponsor text-text-sponsor",
        celebrate: "bg-brand-celebrate text-text-primary",
        /** Nhãn Open đặt trên thẻ màu. */
        "on-color": "bg-surface-card text-status-success-text",
      },
    },
    defaultVariants: { variant: "neutral" },
  },
);

type BadgeVariant = NonNullable<VariantProps<typeof badgeVariants>["variant"]>;

/** Nhãn chung. Trạng thái nghiệp vụ dùng các nhãn có sẵn ở `components/common/status-badge.tsx`. */
function Badge({
  className,
  variant,
  ...props
}: ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return (
    <span data-slot="badge" className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, type BadgeVariant };
