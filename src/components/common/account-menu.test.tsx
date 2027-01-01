import { fireEvent, render, screen } from "@testing-library/react";
import { expect, test, vi } from "vitest";

import { AccountMenu } from "./account-menu";

test("menu hiển thị email, các mục và gọi đăng xuất", async () => {
  const onLogout = vi.fn(async () => {});
  render(
    <AccountMenu
      name="CLB Xanh Hành Động"
      email="volunteer@example.com"
      items={[{ label: "Ticket của tôi", href: "/tickets", icon: "file" }]}
      onLogout={onLogout}
    />,
  );

  fireEvent.click(screen.getByRole("button", { name: "Tài khoản CLB Xanh Hành Động" }));

  expect(await screen.findByText("volunteer@example.com")).toBeInTheDocument();
  expect(screen.getByRole("menuitem", { name: "Ticket của tôi" })).toHaveAttribute(
    "href",
    "/tickets",
  );

  fireEvent.click(screen.getByRole("menuitem", { name: "Đăng xuất" }));
  expect(onLogout).toHaveBeenCalledOnce();
});
