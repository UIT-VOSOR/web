import { SiteShell } from "@/app/_components/site-shell";

/** Khu công khai: Khách và tổ chức đều xem được. */
export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return <SiteShell>{children}</SiteShell>;
}
