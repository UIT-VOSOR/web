import Link from "next/link";
import type { ComponentProps } from "react";

const styles = {
  primary: "bg-action-primary text-surface-card",
  secondary: "border border-border-control bg-surface-card text-text-primary",
};

export const buttonStyles = (variant: keyof typeof styles) =>
  `inline-flex h-11 shrink-0 cursor-pointer items-center justify-center rounded-control px-5 text-body font-semibold whitespace-nowrap ${styles[variant]}`;

export function ButtonLink({
  variant = "primary",
  ...props
}: Omit<ComponentProps<typeof Link>, "className"> & { variant?: keyof typeof styles }) {
  return <Link {...props} className={buttonStyles(variant)} />;
}
