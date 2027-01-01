import { z } from "zod";

import { msg } from "@/lib/messages";

/** Chữ bắt buộc, báo MSG 1 khi trống và MSG 2 khi quá dài. */
export const requiredText = (label: string, max: number) =>
  z
    .string(msg(1))
    .trim()
    .min(1, msg(1))
    .max(max, msg(2, { "Tên trường": label, n: max }));

export const optionalText = (label: string, max: number) =>
  z
    .string()
    .trim()
    .max(max, msg(2, { "Tên trường": label, n: max }))
    .optional();

export const email = z
  .string(msg(1))
  .trim()
  .min(1, msg(1))
  .pipe(z.email(msg(3)));

/** Mật khẩu mới: ít nhất 8 ký tự, gồm cả chữ và số. Khi đăng nhập chỉ cần kiểm tra không trống. */
export const newPassword = z
  .string(msg(1))
  .min(1, msg(1))
  .min(8, msg(4))
  .regex(/\p{L}/u, msg(4))
  .regex(/\d/, msg(4));

/** Số lớn hơn 0 nhập từ ô chữ. */
export const positiveNumber = (label: string) =>
  z
    .string(msg(1))
    .trim()
    .min(1, msg(1))
    .pipe(
      z.coerce
        .number<string>(msg(24, { "Tên trường": label }))
        .positive(msg(24, { "Tên trường": label })),
    );

/** Danh sách chọn nhiều, bắt buộc ít nhất một mục (ví dụ lĩnh vực, BR04). */
export const requiredSelection = z.array(z.string()).min(1, msg(1));
