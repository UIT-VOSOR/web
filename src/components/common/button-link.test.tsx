import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";

import { ButtonLink } from "./button-link";

test("link dạng nút phụ giữ màu viền của biến thể", () => {
  render(
    <ButtonLink href="/login" variant="secondary">
      Đăng nhập
    </ButtonLink>,
  );

  const link = screen.getByRole("link", { name: "Đăng nhập" });
  expect(link).toHaveClass("border-border-control");
  expect(link).not.toHaveClass("border-transparent");
});
