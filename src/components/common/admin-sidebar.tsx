"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { isActivePath } from "@/lib/is-active-path";
import { adminRoutes } from "@/lib/routes";

import { Logo } from "./logo";

const items = [
  { label: "Tài khoản tổ chức", href: adminRoutes.organizations },
  { label: "Bài đăng & phiên Present", href: adminRoutes.posts },
  { label: "Yêu cầu xác minh", href: adminRoutes.verificationRequests },
  { label: "Báo cáo vi phạm", href: adminRoutes.reports },
  { label: "Danh mục lĩnh vực", href: adminRoutes.fields },
  { label: "Thống kê", href: adminRoutes.statistics },
  { label: "Hỗ trợ", href: adminRoutes.support },
  { label: "Kho tri thức", href: adminRoutes.knowledgeBase },
  { label: "Báo cáo hỗ trợ", href: adminRoutes.supportReports },
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="sticky top-0 flex h-dvh w-[248px] shrink-0 flex-col overflow-y-auto bg-text-primary px-4 py-6 text-surface-card">
      <Link
        href={adminRoutes.home}
        aria-label="VOSOR – Trang quản trị"
        className="mx-2 mb-[28px] px-3 py-2"
      >
        <Logo />
      </Link>
      <nav aria-label="Quản trị" className="flex flex-col gap-1.5">
        {items.map((item) => {
          const active = isActivePath(pathname, item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`rounded-control px-3.5 py-[11px] text-label font-semibold ${
                active ? "bg-action-primary" : ""
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
