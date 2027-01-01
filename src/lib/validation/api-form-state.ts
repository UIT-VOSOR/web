import { ApiError } from "@/lib/api/api-error";

import type { FormState } from "./form-state";
import { formValues } from "./parse-form";

/**
 * Chuyển lỗi của Backend thành trạng thái form, dùng trong `catch` của Server Action. Lỗi khác `ApiError`
 * (kể cả `redirect()`) được ném lại. `fieldByCode` gắn lỗi nghiệp vụ vào ô tương ứng, ví dụ `{ EMAIL_TAKEN: "email" }`.
 */
export function apiFormState(
  error: unknown,
  formData: FormData,
  fieldByCode: Record<string, string> = {},
): FormState {
  if (!(error instanceof ApiError)) throw error;

  const state: FormState = { status: "error", fieldErrors: {}, values: formValues(formData) };
  const field = fieldByCode[error.code];
  if (field) state.fieldErrors[field] = error.message;

  for (const { field, message } of error.fieldErrors) {
    // Trường không có trên form thì báo chung, nếu không người dùng sẽ không thấy lỗi.
    if (formData.has(field)) state.fieldErrors[field] ??= message;
    else state.message ??= message;
  }
  if (Object.keys(state.fieldErrors).length === 0) state.message ??= error.message;
  return state;
}
