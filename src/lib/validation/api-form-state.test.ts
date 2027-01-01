import { describe, expect, it } from "vitest";

import { ApiError } from "@/lib/api/api-error";
import { msg } from "@/lib/messages";

import { apiFormState } from "./api-form-state";

function form(entries: Record<string, string>) {
  const data = new FormData();
  for (const [name, value] of Object.entries(entries)) data.set(name, value);
  return data;
}

describe("apiFormState", () => {
  it("gắn lỗi từng trường vào ô, giữ giá trị đã nhập trừ mật khẩu", () => {
    const error = new ApiError({
      status: 400,
      code: "VALIDATION_FAILED",
      errors: [{ field: "email", message: msg(3) }],
    });
    expect(apiFormState(error, form({ email: "abc", password: "bi-mat" }))).toEqual({
      status: "error",
      fieldErrors: { email: msg(3) },
      values: { email: "abc" },
    });
  });

  it("báo chung khi lỗi thuộc trường không có trên form", () => {
    const error = new ApiError({
      status: 400,
      code: "VALIDATION_FAILED",
      errors: [{ field: "items[0].name", message: "Thiếu tên" }],
    });
    expect(apiFormState(error, form({ email: "abc" })).message).toBe("Thiếu tên");
  });

  it("gắn lỗi nghiệp vụ vào ô theo mã, còn lại báo chung", () => {
    const error = new ApiError({ status: 409, code: "EMAIL_TAKEN" });
    const data = form({ email: "a@b.vn" });
    expect(apiFormState(error, data, { EMAIL_TAKEN: "email" })).toMatchObject({
      fieldErrors: { email: msg(5) },
    });
    expect(apiFormState(error, data)).toMatchObject({ message: msg(5), fieldErrors: {} });
  });

  it("ném lại lỗi không phải của Backend", () => {
    const redirect = new Error("NEXT_REDIRECT");
    expect(() => apiFormState(redirect, form({}))).toThrow(redirect);
  });
});
