import type { VariantProps } from "class-variance-authority";
import Link from "next/link";
import type { ComponentProps } from "react";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/** Link có hình dạng nút, cùng kiểu với `Button`. */
export function ButtonLink({
  variant,
  size,
  ...props
}: Omit<ComponentProps<typeof Link>, "className"> & VariantProps<typeof buttonVariants>) {
  return <Link {...props} className={cn(buttonVariants({ variant, size }))} />;
}
