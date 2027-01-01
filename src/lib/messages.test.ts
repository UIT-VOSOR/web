import { expect, test } from "vitest";

import { msg } from "./messages";

test("lấy thông điệp và điền giá trị", () => {
  expect(msg(19)).toBe("Cập nhật thành công.");
  expect(msg(2, { "Tên trường": "Mô tả", n: 500 })).toBe("Mô tả không được vượt quá 500 ký tự.");
  expect(msg(64, { mã: "TK-12" })).toBe("Đã tạo ticket TK-12.");
});
