"use client";

import { Menu } from "@base-ui/react/menu";
import Link from "next/link";
import { startTransition } from "react";

import { Icon, type IconName } from "./icon";
import { InitialsAvatar } from "./initials-avatar";

export type AccountMenuItem = { label: string; href: string; icon: IconName };

const itemStyles =
  "flex w-full cursor-pointer items-center gap-3 rounded-control px-3 py-[11px] text-body font-semibold outline-none data-highlighted:bg-surface-canvas-admin";

/** Menu tài khoản trên thanh trên cùng, dùng cho cả Web client và Web admin. */
export function AccountMenu({
  name,
  email,
  avatarVariant,
  area = "site",
  items = [],
  onLogout,
}: {
  name: string;
  email?: string;
  avatarVariant?: "VOLUNTEER" | "SPONSOR";
  area?: "site" | "admin";
  items?: AccountMenuItem[];
  onLogout: () => Promise<void>;
}) {
  const isAdmin = area === "admin";
  const separatorStyles = `h-px ${isAdmin ? "bg-border-default-admin" : "bg-border-default"}`;

  return (
    <Menu.Root modal={false}>
      <Menu.Trigger
        aria-label={`Tài khoản ${name}`}
        className="flex shrink-0 cursor-pointer items-center gap-2 rounded-control text-small font-semibold"
      >
        <InitialsAvatar name={name} variant={avatarVariant} />
        <span className="hidden max-w-48 truncate md:inline">{name}</span>
        <Icon name="chevron-down" className="text-text-muted" />
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner align="end" sideOffset={isAdmin ? 30 : 32} className="z-50">
          <Menu.Popup
            className={`flex flex-col gap-0.5 rounded-panel border bg-surface-card p-2.5 text-text-primary outline-none ${
              isAdmin ? "w-[260px] border-border-default-admin" : "w-[300px] border-border-default"
            }`}
          >
            <div className="flex items-center gap-2.5 p-3">
              <InitialsAvatar name={name} variant={avatarVariant} />
              <div className="min-w-0 flex-1">
                <p className="truncate text-small font-semibold">{name}</p>
                {email && <p className="truncate text-cap text-text-muted">{email}</p>}
              </div>
            </div>
            <Menu.Separator className={separatorStyles} />
            {items.length > 0 && (
              <>
                {items.map((item) => (
                  <Menu.LinkItem
                    key={item.href}
                    closeOnClick
                    render={<Link href={item.href} />}
                    className={itemStyles}
                  >
                    <Icon name={item.icon} />
                    {item.label}
                  </Menu.LinkItem>
                ))}
                <Menu.Separator className={separatorStyles} />
              </>
            )}
            <Menu.Item
              onClick={() => startTransition(onLogout)}
              className={`${itemStyles} text-status-danger-text`}
            >
              <Icon name="sign-out" />
              Đăng xuất
            </Menu.Item>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
}
