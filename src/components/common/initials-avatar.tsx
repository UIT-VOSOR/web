import { getInitials } from "@/lib/initials";

export function InitialsAvatar({
  name,
  variant = "VOLUNTEER",
}: {
  name: string;
  variant?: "VOLUNTEER" | "SPONSOR";
}) {
  const style =
    variant === "SPONSOR"
      ? "rounded-control bg-surface-sponsor text-text-sponsor"
      : "rounded-pill bg-surface-volunteer text-action-primary";

  return (
    <span
      aria-hidden
      className={`flex size-9 shrink-0 items-center justify-center text-small font-semibold ${style}`}
    >
      {getInitials(name)}
    </span>
  );
}
