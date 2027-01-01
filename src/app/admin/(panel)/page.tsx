import { redirect } from "next/navigation";

import { adminRoutes } from "@/lib/routes";

/** Tài liệu chưa quy định màn hình mở đầu: tạm mở mục đầu tiên của thanh bên. */
export default function AdminHomePage() {
  redirect(adminRoutes.organizations);
}
