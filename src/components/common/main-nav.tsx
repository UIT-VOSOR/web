"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { isActivePath } from "@/lib/is-active-path";
import { routes } from "@/lib/routes";

import { Icon, type IconName } from "./icon";

const items: { label: string; href: string; icon: IconName }[] = [
  { label: "Trang chủ", href: routes.marketplace, icon: "home" },
  { label: "Yêu cầu", href: routes.receivedRequests, icon: "user-plus" },
  { label: "Chat", href: routes.chat, icon: "chat" },
];

export function MainNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Điều hướng chính" className="flex flex-1 items-center justify-center sm:gap-2">
      {items.map((item) => {
        const active = isActivePath(pathname, item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-label={item.label}
            aria-current={active ? "page" : undefined}
            title={item.label}
            className={`flex h-12 w-12 items-center justify-center rounded-control lg:w-[84px] ${
              active ? "bg-surface-volunteer text-action-primary" : "text-text-muted"
            }`}
          >
            <Icon name={item.icon} />
          </Link>
        );
      })}
    </nav>
  );
}
