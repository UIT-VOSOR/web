import type { z } from "zod";

import type { FormState } from "./form-state";

/** Giá trị chữ đã nhập, để điền lại form sau khi báo lỗi. Bỏ mật khẩu và trường nội bộ của React. */
export function formValues(formData: FormData): FormState["values"] {
  const values: FormState["values"] = {};
  for (const [name, value] of formData) {
    if (typeof value !== "string" || name.startsWith("$ACTION") || /password/i.test(name)) continue;
    values[name] = value;
  }
  return values;
}

/**
 * Kiểm tra dữ liệu form bằng schema. Mỗi ô chỉ giữ lỗi đầu tiên.
 * `arrays` là tên các trường chọn nhiều, luôn nhận về mảng.
 */
export function parseForm<Schema extends z.ZodType>(
  schema: Schema,
  formData: FormData,
  { arrays = [] }: { arrays?: string[] } = {},
): { success: true; data: z.output<Schema> } | { success: false; state: FormState } {
  const input: Record<string, unknown> = {};

  for (const [name, value] of formData) {
    if (name.startsWith("$ACTION") || arrays.includes(name)) continue;
    input[name] = value;
  }
  for (const name of arrays) input[name] = formData.getAll(name);

  const result = schema.safeParse(input);
  if (result.success) return { success: true, data: result.data };

  const fieldErrors: FormState["fieldErrors"] = {};
  let message: string | undefined;
  for (const issue of result.error.issues) {
    if (issue.path.length === 0) message ??= issue.message;
    else fieldErrors[String(issue.path[0])] ??= issue.message;
  }
  const values = formValues(formData);
  for (const name of arrays) delete values[name];
  return { success: false, state: { status: "error", message, fieldErrors, values } };
}
