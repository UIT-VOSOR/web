"use server";

import { redirect } from "next/navigation";

import { adminRoutes, routes } from "@/lib/routes";

// TODO(#15): gọi API đăng xuất và xóa cookie phiên trước khi chuyển trang (UC65). Hiện chưa có phiên nên chỉ chuyển trang.

export async function logout() {
  redirect(routes.login);
}

export async function logoutAdmin() {
  redirect(adminRoutes.login);
}
