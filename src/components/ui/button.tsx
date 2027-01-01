import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-control border border-transparent font-semibold whitespace-nowrap transition-colors select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action-primary disabled:cursor-not-allowed disabled:border-border-default disabled:bg-surface-subtle disabled:text-text-muted",
  {
    variants: {
      variant: {
        default: "bg-action-primary text-surface-card hover:bg-action-primary/90",
        secondary:
          "border-border-control bg-surface-card text-text-primary hover:bg-surface-subtle",
        dark: "bg-text-primary text-surface-card hover:bg-text-primary/90",
        destructive:
          "border-status-live bg-surface-card text-status-danger-text hover:bg-status-danger-bg",
        ghost:
          "text-action-primary hover:bg-surface-subtle disabled:border-transparent disabled:bg-transparent",
      },
      size: {
        default: "h-11 px-5 text-body",
        sm: "h-9 px-3.5 text-small",
        icon: "size-11",
        "icon-sm": "size-9",
      },
    },
    compoundVariants: [
      { variant: "ghost", size: "default", className: "px-2" },
      { variant: "ghost", size: "sm", className: "px-2" },
    ],
    defaultVariants: { variant: "default", size: "default" },
  },
);

/** Nút theo Figma: Primary (mặc định), Secondary, Dark, Danger, Ghost; cỡ M (mặc định) và S. */
function Button({
  className,
  variant,
  size,
  ...props
}: Omit<ButtonPrimitive.Props, "className"> &
  VariantProps<typeof buttonVariants> & { className?: string }) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}

export { Button, buttonVariants };
