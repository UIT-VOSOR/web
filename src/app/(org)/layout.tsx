import { SiteShell } from "@/app/_components/site-shell";

/** Khu Volunteer, Sponsor đã đăng nhập. */
// TODO(#15): chuyển Khách về trang Đăng nhập; hàm đọc dữ liệu cũng phải tự kiểm tra phiên.
export default function OrgLayout({ children }: { children: React.ReactNode }) {
  return <SiteShell>{children}</SiteShell>;
}
