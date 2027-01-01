import { Suspense } from "react";

import { AccountMenu } from "@/components/common/account-menu";
import { AdminSidebar } from "@/components/common/admin-sidebar";
import { logoutAdmin } from "@/features/auth/actions";

/** Khu quản trị: thanh bên và thanh trên cùng chỉ có menu tài khoản. */
// TODO(#15): chỉ cho Quản trị viên vào, chưa đăng nhập thì chuyển về trang đăng nhập quản trị.
export default function AdminPanelLayout({ children }: { children: React.ReactNode }) {
  return (
    <div data-area="admin" className="flex min-h-dvh flex-1 bg-surface-canvas-admin">
      <Suspense fallback={<div className="w-[248px] shrink-0 bg-text-primary" />}>
        <AdminSidebar />
      </Suspense>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-[72px] items-center justify-end border-b border-border-default-admin bg-surface-card px-10">
          <AccountMenu name="Quản trị viên" area="admin" onLogout={logoutAdmin} />
        </header>
        <main className="flex flex-1 flex-col px-10 pt-8 pb-12">{children}</main>
      </div>
    </div>
  );
}
