"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { useFormStatus } from "react-dom";

import { Button } from "@/components/ui/button";
import { FieldError, FieldGroup } from "@/components/ui/field";
import { Spinner } from "@/components/ui/spinner";
import { showToast } from "@/components/ui/toast";
import type { FormState } from "@/lib/validation/form-state";

/**
 * Form gắn với `useActionState`. Có lỗi thì chuyển con trỏ tới ô sai đầu tiên;
 * thành công mà có `message` thì hiện toast. Tắt kiểm tra của trình duyệt để dùng câu chữ MSG.
 */
export function ActionForm({
  state,
  action,
  children,
}: {
  state: FormState;
  action: (formData: FormData) => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.status === "error") {
      ref.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
    }
    if (state.status === "success" && state.message) showToast("success", state.message);
  }, [state]);

  return (
    <form ref={ref} action={action} noValidate>
      <FieldGroup>
        {children}
        {state.status === "error" && state.message && <FieldError>{state.message}</FieldError>}
      </FieldGroup>
    </form>
  );
}

/** Nút gửi của form, tự khóa khi đang xử lý. */
export function SubmitButton({ children }: { children: ReactNode }) {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" disabled={pending}>
      {pending && <Spinner />}
      {children}
    </Button>
  );
}
