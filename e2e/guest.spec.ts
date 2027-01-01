import { expect, test } from "@playwright/test";

test("Khách thấy Đăng ký, Đăng nhập, không có nút tạo", async ({ page }) => {
  await page.goto("/");

  const header = page.getByRole("banner");
  await expect(header.getByRole("link", { name: "Đăng ký" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Mở trợ lý AI" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Tạo mới" })).toBeHidden();
  await expect(header.getByRole("link", { name: "Chat" })).toBeHidden();

  await header.getByRole("link", { name: "Đăng nhập" }).click();
  await expect(page).toHaveURL("/login");
  await expect(page.getByRole("heading", { name: "Đăng nhập" })).toBeVisible();
});

test("Khách mở và đóng khung trợ lý AI", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Mở trợ lý AI" }).click();

  const panel = page.getByRole("dialog", { name: "Helpdesk" });
  await expect(panel).toBeVisible();

  await panel.getByRole("button", { name: "Đóng trợ lý AI" }).click();
  await expect(panel).toBeHidden();
});

test("tìm kiếm trên thanh điều hướng mở Trang chủ kèm từ khóa", async ({ page }) => {
  await page.goto("/login");
  const search = page.getByRole("searchbox", { name: "Tìm Proposal, Package, tổ chức" });
  await search.fill("rừng xanh");
  await search.press("Enter");

  await expect(page).toHaveURL((url) => {
    return url.pathname === "/" && url.searchParams.get("keyword") === "rừng xanh";
  });
});

test("đường dẫn không tồn tại trả về 404 tiếng Việt", async ({ page }) => {
  const response = await page.goto("/khong-ton-tai");

  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "Không tìm thấy trang" })).toBeVisible();
  await page.getByRole("link", { name: "Về Trang chủ" }).click();
  await expect(page).toHaveURL("/");
});
