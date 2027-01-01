import Link from "next/link";
import { Suspense, type ReactNode } from "react";

import { AccountMenu, type AccountMenuItem } from "@/components/common/account-menu";
import { ButtonLink } from "@/components/common/button-link";
import { CreateButton } from "@/components/common/create-button";
import { Icon } from "@/components/common/icon";
import { MainNav } from "@/components/common/main-nav";
import { SiteHeader } from "@/components/common/site-header";
import { logout } from "@/features/auth/actions";
import { HelpdeskLauncher } from "@/features/helpdesk/components/helpdesk-launcher";
import { getViewer, type Viewer } from "@/lib/auth/viewer";
import { routes } from "@/lib/routes";

/** Khung chung của Web client: thanh điều hướng, nội dung, nút nổi. */
export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <>
      <SiteHeader>
        <Suspense>
          <HeaderActions />
        </Suspense>
      </SiteHeader>
      <main className="mx-auto flex w-full max-w-[1248px] flex-1 flex-col px-6 py-8">
        {children}
      </main>
      <div className="pointer-events-none fixed right-4 bottom-8 z-40 flex flex-col items-end gap-3 md:right-10">
        <Suspense>
          <FloatingButtons />
        </Suspense>
      </div>
    </>
  );
}

async function HeaderActions() {
  const viewer = await getViewer();

  if (!viewer) {
    return (
      <div className="ml-auto flex gap-3">
        <ButtonLink href={routes.login} variant="secondary">
          Đăng nhập
        </ButtonLink>
        <ButtonLink href={routes.register}>Đăng ký</ButtonLink>
      </div>
    );
  }

  return (
    <>
      <MainNav />
      <Link
        href={routes.notifications}
        aria-label="Thông báo"
        title="Thông báo"
        className="flex size-11 shrink-0 items-center justify-center rounded-control border border-border-default"
      >
        <Icon name="bell" />
      </Link>
      <AccountMenu
        name={viewer.name}
        email={viewer.email}
        avatarVariant={viewer.role}
        items={accountMenuItems(viewer.role)}
        onLogout={logout}
      />
    </>
  );
}

async function FloatingButtons() {
  const viewer = await getViewer();
  const canCreate = viewer !== null && !viewer.isBlocked;

  return (
    <>
      <HelpdeskLauncher aboveCreateButton={canCreate} />
      {canCreate && <CreateButton />}
    </>
  );
}

function accountMenuItems(role: Viewer["role"]): AccountMenuItem[] {
  return [
    { label: "Portfolio của tôi", href: routes.myPortfolio, icon: "user" },
    {
      label: "Proposal / Package",
      href: role === "VOLUNTEER" ? routes.myProposals : routes.myPackages,
      icon: "file",
    },
    { label: "Phiên Present của tôi", href: routes.myPresentSessions, icon: "play" },
    { label: "Lịch sử tài trợ", href: routes.sponsorshipHistory, icon: "clock" },
    { label: "Ticket của tôi", href: routes.myTickets, icon: "file" },
  ];
}
