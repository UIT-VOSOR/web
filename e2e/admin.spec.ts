import { expect, test } from "@playwright/test";

// TODO(#15): đăng nhập Quản trị viên trước khi vào khu quản trị.

test("thanh bên quản trị tô sáng mục đang mở", async ({ page }) => {
  await page.goto("/admin/statistics");
  const sidebar = page.getByRole("navigation", { name: "Quản trị" });
  const current = sidebar.locator("[aria-current=page]");
  await expect(current).toHaveText("Thống kê");

  await sidebar.getByRole("link", { name: "Kho tri thức" }).click();
  await expect(page).toHaveURL("/admin/knowledge-base");
  await expect(current).toHaveText("Kho tri thức");
});

test("Đăng xuất ở khu quản trị chuyển về trang đăng nhập quản trị", async ({ page }) => {
  await page.goto("/admin/statistics");
  await page.getByRole("button", { name: "Tài khoản Quản trị viên" }).click();
  await page.getByRole("menuitem", { name: "Đăng xuất" }).click();

  await expect(page).toHaveURL("/admin/login");
});
