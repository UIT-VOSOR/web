import Form from "next/form";
import Link from "next/link";
import type { ReactNode } from "react";

import { routes } from "@/lib/routes";

import { Icon } from "./icon";
import { Logo } from "./logo";

/** Khung thanh điều hướng Web client; phần bên phải tùy theo người xem. */
export function SiteHeader({ children }: { children?: ReactNode }) {
  return (
    <header className="h-[76px] border-b border-border-default bg-surface-card">
      <div className="mx-auto flex h-full max-w-[1248px] items-center gap-3 px-4 sm:px-6 lg:gap-5">
        <Link href={routes.marketplace} aria-label="VOSOR – Trang chủ" className="shrink-0">
          <Logo wordmarkClassName="hidden sm:inline" />
        </Link>
        <Form action={routes.marketplace} role="search" className="hidden w-[330px] lg:block">
          <label className="flex h-[46px] items-center gap-2.5 rounded-control border border-border-control px-[18px] text-text-muted focus-within:border-action-primary">
            <Icon name="search" />
            <input
              type="search"
              name="keyword"
              aria-label="Tìm Proposal, Package, tổ chức"
              placeholder="Tìm Proposal, Package, tổ chức"
              className="min-w-0 flex-1 text-text-primary outline-none placeholder:text-text-muted"
            />
          </label>
        </Form>
        {children}
      </div>
    </header>
  );
}
