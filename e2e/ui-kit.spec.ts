import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/ui-kit");
});

test("form báo lỗi theo MSG, giữ giá trị đã nhập rồi gửi thành công", async ({ page }) => {
  const email = page.getByLabel("Email");
  await email.fill("sai");
  await page.getByLabel("Ngân sách cần").fill("0");
  await page.getByRole("button", { name: "Lưu" }).click();

  const name = page.getByLabel("Tên", { exact: false }).first();
  await expect(name).toHaveAccessibleDescription("Vui lòng nhập đầy đủ các trường bắt buộc.");
  await expect(name).toBeFocused();
  await expect(email).toHaveAccessibleDescription("Email không hợp lệ.");
  await expect(email).toHaveValue("sai");
  await expect(page.getByText("Ngân sách cần phải là số lớn hơn 0.")).toBeVisible();

  await name.fill("CLB Xanh");
  await email.fill("a@example.com");
  await page.getByLabel("Ngân sách cần").fill("500000");
  await page.getByRole("combobox", { name: "Cấp quy mô" }).click();
  await page.getByRole("option", { name: "Cấp khu vực" }).click();
  await expect(page.getByRole("combobox", { name: "Cấp quy mô" })).toHaveText("Cấp khu vực");
  await page.getByText("Giáo dục").click();
  await page.getByRole("button", { name: "Lưu" }).click();

  await expect(page.getByText("Cập nhật thành công.")).toBeVisible();
});

test("hộp thoại đóng bằng nút và phím Escape", async ({ page }) => {
  const dialog = page.getByRole("dialog", { name: "Gửi yêu cầu xác minh" });

  await page.getByRole("button", { name: "Mở hộp thoại" }).click();
  await expect(dialog).toBeVisible();
  await dialog.getByRole("button", { name: "Đóng" }).click();
  await expect(dialog).toBeHidden();

  await page.getByRole("button", { name: "Mở hộp thoại" }).click();
  await expect(dialog).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
});

test("xác nhận xóa xong thì đóng hộp thoại và hiện thông báo", async ({ page }) => {
  await page.getByRole("button", { name: "Xóa bài đăng" }).click();
  const dialog = page.getByRole("alertdialog", { name: "Xóa bài đăng" });
  await expect(dialog).toHaveAccessibleDescription(/không thể hoàn tác/);

  await dialog.getByRole("button", { name: "Xóa" }).click();
  await expect(dialog).toBeHidden();

  const toastText = page.getByText("Xóa thành công.");
  await expect(toastText).toBeVisible();
  // Nút đóng chỉ lộ ra với công cụ trợ năng khi danh sách thông báo được rê chuột hoặc focus.
  await toastText.hover();
  await page.getByRole("button", { name: "Đóng thông báo" }).click();
  await expect(toastText).toBeHidden();
});

test("không tràn ngang ở màn hình 360px", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBe(0);
});
