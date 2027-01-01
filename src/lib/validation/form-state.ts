/** Kết quả một lần gửi form, trả về từ Server Action cho `useActionState`. */
export type FormState = {
  status: "idle" | "error" | "success";
  /** Thông báo chung của form, ví dụ lỗi không thuộc ô nào. */
  message?: string;
  fieldErrors: Record<string, string | undefined>;
  /** Giá trị đã nhập, dùng làm `defaultValue` vì React xóa form sau mỗi lần gửi. Không chứa mật khẩu. */
  values: Record<string, string | undefined>;
};

export const initialFormState: FormState = { status: "idle", fieldErrors: {}, values: {} };
