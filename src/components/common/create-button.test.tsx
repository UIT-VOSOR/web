import { fireEvent, render, screen } from "@testing-library/react";
import { expect, test } from "vitest";

import { routes } from "@/lib/routes";

import { CreateButton } from "./create-button";

function openMenu() {
  render(<CreateButton />);
  fireEvent.click(screen.getByRole("button", { name: "Tạo mới" }));
}

test("mở menu gồm Tạo bài đăng và Mở phiên Present", () => {
  render(<CreateButton />);
  expect(screen.queryByRole("link")).not.toBeInTheDocument();

  fireEvent.click(screen.getByRole("button", { name: "Tạo mới" }));

  expect(screen.getByRole("link", { name: /Tạo bài đăng/ })).toHaveAttribute(
    "href",
    routes.newPost,
  );
  expect(screen.getByRole("link", { name: /Mở phiên Present/ })).toHaveAttribute(
    "href",
    routes.newPresentSession,
  );
});

test("phím Escape đóng menu và trả focus về nút", () => {
  openMenu();
  fireEvent.keyDown(document, { key: "Escape" });

  expect(screen.queryByRole("link")).not.toBeInTheDocument();
  expect(screen.getByRole("button", { name: "Tạo mới" })).toHaveFocus();
});

test("bấm ra ngoài thì đóng menu", () => {
  openMenu();
  fireEvent.pointerDown(document.body);

  expect(screen.queryByRole("link")).not.toBeInTheDocument();
});
