"use client";

import { Avatar } from "@base-ui/react/avatar";

import { getInitials } from "@/lib/initials";
import { cn } from "@/lib/utils";

const sizes = {
  36: { box: "size-9", text: "text-small font-semibold", square: "rounded-[9px]" },
  44: { box: "size-11", text: "text-body font-semibold", square: "rounded-[11px]" },
  60: { box: "size-[60px]", text: "text-h2 font-bold", square: "rounded-[16px]" },
};

/** Logo tổ chức; chưa có hoặc không tải được thì hiện chữ viết tắt. Volunteer hình tròn, Sponsor bo góc. */
export function OrganizationAvatar({
  name,
  role = "VOLUNTEER",
  logoUrl,
  size = 36,
}: {
  name: string;
  role?: "VOLUNTEER" | "SPONSOR";
  logoUrl?: string;
  size?: keyof typeof sizes;
}) {
  const { box, text, square } = sizes[size];

  return (
    <Avatar.Root
      aria-hidden
      className={cn(
        "flex shrink-0 items-center justify-center overflow-hidden",
        box,
        text,
        role === "SPONSOR"
          ? ["bg-surface-sponsor text-text-sponsor", square]
          : "rounded-pill bg-surface-volunteer text-action-primary",
      )}
    >
      {logoUrl && <Avatar.Image src={logoUrl} alt="" className="size-full object-cover" />}
      <Avatar.Fallback>{getInitials(name)}</Avatar.Fallback>
    </Avatar.Root>
  );
}
