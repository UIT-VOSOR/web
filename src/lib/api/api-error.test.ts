import { describe, expect, it } from "vitest";

import { msg } from "@/lib/messages";

import { toApiError } from "./api-error";

describe("toApiError", () => {
  it("dùng MSG của SRS khi mã lỗi có MSG", () => {
    const error = toApiError(403, { code: "ACCOUNT_BLOCKED", detail: "Câu khác với SRS" });
    expect(error).toMatchObject({ status: 403, code: "ACCOUNT_BLOCKED", message: msg(11) });
  });

  it("dùng câu của Backend khi mã nghiệp vụ không có MSG", () => {
    const detail = "Tổ chức đang bị chặn.";
    expect(toApiError(409, { code: "ALREADY_BLOCKED", detail }).message).toBe(detail);
  });

  it("không hiển thị chi tiết kỹ thuật của lỗi chung", () => {
    const error = toApiError(404, { code: "NOT_FOUND", detail: "Không tìm thấy Post với id 7" });
    expect(error.message).not.toContain("id 7");
  });

  it.each(["<html>502</html>", undefined, null, { message: "x" }])(
    "nhận response không phải ProblemDetail: %j",
    (body) => {
      expect(toApiError(502, body)).toMatchObject({ status: 502, code: "UNKNOWN" });
    },
  );
});
