import { expect, test } from "vitest";
import { z } from "zod";

import { msg } from "@/lib/messages";

import { email, newPassword, positiveNumber, requiredSelection, requiredText } from "./fields";
import { parseForm } from "./parse-form";

const schema = z.object({
  name: requiredText("Tên tổ chức", 10),
  email,
  password: newPassword,
  budget: positiveNumber("Ngân sách cần"),
  categoryIds: requiredSelection,
});

function submit(fields: Record<string, string>, categoryIds: string[] = []) {
  const formData = new FormData();
  for (const [name, value] of Object.entries(fields)) formData.append(name, value);
  for (const id of categoryIds) formData.append("categoryIds", id);
  return parseForm(schema, formData, { arrays: ["categoryIds"] });
}

test("dữ liệu hợp lệ được chuẩn hóa", () => {
  const fields = { name: " CLB ", email: "a@b.vn", password: "matkhau1", budget: "500000" };

  expect(submit(fields, ["1"])).toEqual({
    success: true,
    data: { ...fields, name: "CLB", budget: 500000, categoryIds: ["1"] },
  });
});

test("bỏ trống thì mọi ô báo MSG 1, kể cả khi trường không được gửi lên", () => {
  for (const result of [submit({}), submit({ name: " ", email: "", password: "", budget: "" })]) {
    expect(result).toMatchObject({
      success: false,
      state: {
        status: "error",
        fieldErrors: {
          name: msg(1),
          email: msg(1),
          password: msg(1),
          budget: msg(1),
          categoryIds: msg(1),
        },
      },
    });
  }
});

test("sai định dạng thì báo đúng MSG và giữ giá trị đã nhập, trừ mật khẩu", () => {
  const result = submit(
    { name: "Tên quá dài rồi", email: "sai", password: "12345678", budget: "-5" },
    ["1"],
  );

  expect(result).toMatchObject({
    state: {
      fieldErrors: {
        name: "Tên tổ chức không được vượt quá 10 ký tự.",
        email: "Email không hợp lệ.",
        password: msg(4),
        budget: "Ngân sách cần phải là số lớn hơn 0.",
      },
      values: { name: "Tên quá dài rồi", email: "sai", budget: "-5" },
    },
  });
  expect(result).not.toHaveProperty("state.values.password");
});
