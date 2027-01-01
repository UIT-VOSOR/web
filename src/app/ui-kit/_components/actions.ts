"use server";

import { z } from "zod";

import { msg } from "@/lib/messages";
import { email, positiveNumber, requiredSelection, requiredText } from "@/lib/validation/fields";
import { initialFormState, type FormState } from "@/lib/validation/form-state";
import { parseForm } from "@/lib/validation/parse-form";

const schema = z.object({
  name: requiredText("Tên", 50),
  email,
  budget: positiveNumber("Ngân sách cần"),
  scale: requiredText("Cấp quy mô", 50),
  categoryIds: requiredSelection,
});

/** Chỉ kiểm tra dữ liệu, không lưu gì. */
export async function submitDemo(_previous: FormState, formData: FormData): Promise<FormState> {
  const result = parseForm(schema, formData, { arrays: ["categoryIds"] });
  if (!result.success) return result.state;

  return { ...initialFormState, status: "success", message: msg(19) };
}
