import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";

import { ButtonLink } from "@/components/common/button-link";
import { OrganizationAvatar } from "@/components/common/organization-avatar";
import { PagePagination } from "@/components/common/page-pagination";
import {
  AccountStatusBadge,
  ItemStatusBadge,
  NegotiateStatusBadge,
  OrganizationTypeBadge,
  PresentStatusBadge,
} from "@/components/common/status-badge";
import { VerifiedMark } from "@/components/common/verified-mark";
import { Button } from "@/components/ui/button";
import { Empty, EmptyContent, EmptyDescription, EmptyTitle } from "@/components/ui/empty";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { msg } from "@/lib/messages";

import { DemoForm } from "./_components/demo-form";
import { DemoOverlays } from "./_components/demo-overlays";

export const metadata: Metadata = { title: "UI kit", robots: { index: false } };

/** Trang xem thử component, chỉ mở khi chạy dev hoặc build với UI_KIT=1 (kiểm thử E2E). */
export default function UiKitPage() {
  if (process.env.NODE_ENV !== "development" && process.env.UI_KIT !== "1") notFound();

  return (
    <main className="mx-auto flex w-full max-w-[1248px] flex-col gap-8 px-6 py-8">
      <h1 className="text-h1 font-bold">UI kit</h1>

      <Section title="Nút">
        {(["default", "secondary", "dark", "destructive", "ghost"] as const).map((variant) => (
          <div key={variant} className="flex items-center gap-2">
            <Button variant={variant}>Nút</Button>
            <Button variant={variant} size="sm">
              Nút
            </Button>
          </div>
        ))}
        <Button disabled>Nút</Button>
        <ButtonLink href="/ui-kit" variant="secondary">
          Link dạng nút
        </ButtonLink>
      </Section>

      <Section title="Nhãn trạng thái">
        <VerifiedMark />
        <AccountStatusBadge status="NORMAL" />
        <AccountStatusBadge status="WARNED" />
        <AccountStatusBadge status="BLOCKED" />
        <ItemStatusBadge status="OPEN" />
        <ItemStatusBadge status="CLOSED" />
        <NegotiateStatusBadge status="PENDING" />
        <NegotiateStatusBadge status="SIGNED" />
        <NegotiateStatusBadge status="COMPLETE" />
        <NegotiateStatusBadge status="CANCEL" />
        <PresentStatusBadge status="PENDING" />
        <PresentStatusBadge status="LIVE" />
        <PresentStatusBadge status="ENDED" />
        <OrganizationTypeBadge type="VOLUNTEER" />
        <OrganizationTypeBadge type="SPONSOR" />
        <span className="rounded-panel bg-surface-volunteer p-3">
          <ItemStatusBadge status="OPEN" onColor />
        </span>
      </Section>

      <Section title="Logo tổ chức">
        {([36, 44, 60] as const).map((size) => (
          <div key={size} className="flex items-center gap-2">
            <OrganizationAvatar name="CLB Xanh Hành Động" size={size} />
            <OrganizationAvatar name="An Phú Foods" role="SPONSOR" size={size} />
          </div>
        ))}
        <OrganizationAvatar name="VOSOR" logoUrl="/brand/logo-mark.svg" size={60} />
        <OrganizationAvatar name="Logo Hỏng" logoUrl="/khong-co.png" size={60} />
      </Section>

      <div className="grid gap-8 lg:grid-cols-2">
        <Section title="Form">
          <DemoForm />
        </Section>
        <Section title="Hộp thoại, thông báo, xem thêm">
          <DemoOverlays />
        </Section>
      </div>

      <DemoTable />
      <div data-area="admin" className="flex flex-col gap-5 bg-surface-canvas-admin p-6">
        <DemoTable />
        <PagePagination page={4} totalPages={12} getHref={(page) => `/ui-kit?page=${page}`} />
      </div>

      <Section title="Trạng thái rỗng">
        <Empty>
          <EmptyTitle>{msg(22)}</EmptyTitle>
          <EmptyDescription>Thử từ khóa khác hoặc bỏ bớt bộ lọc.</EmptyDescription>
          <EmptyContent>
            <Button variant="secondary" size="sm">
              Xóa bộ lọc
            </Button>
          </EmptyContent>
        </Empty>
      </Section>
    </main>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-4 rounded-card border border-border-default bg-surface-card p-6">
      <h2 className="text-h2 font-bold">{title}</h2>
      <div className="flex flex-wrap items-center gap-3">{children}</div>
    </section>
  );
}

function DemoTable() {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Tên tổ chức</TableHead>
          <TableHead>Trạng thái</TableHead>
          <TableHead>Ngày tạo</TableHead>
          <TableHead className="text-right">Thao tác</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {["CLB Xanh Hành Động", "Đội Mùa Hè Xanh"].map((name) => (
          <TableRow key={name}>
            <TableCell className="font-semibold">
              <span className="flex items-center gap-2.5">
                <OrganizationAvatar name={name} />
                {name}
              </span>
            </TableCell>
            <TableCell>
              <AccountStatusBadge status="NORMAL" />
            </TableCell>
            <TableCell>12/11/2026</TableCell>
            <TableCell className="text-right">
              <Button variant="ghost" size="sm">
                Xem chi tiết
              </Button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
