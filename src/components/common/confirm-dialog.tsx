"use client";

import { AlertDialog } from "@base-ui/react/alert-dialog";
import { useState, useTransition, type ReactElement } from "react";

import { Button } from "@/components/ui/button";
import {
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogTitle,
} from "@/components/ui/dialog";
import { Spinner } from "@/components/ui/spinner";

/** Hộp thoại xác nhận, ví dụ MSG 28 (Xóa/Hủy), MSG 34 (Xác nhận/Hủy). Đóng lại khi `onConfirm` xong. */
export function ConfirmDialog({
  trigger,
  title,
  message,
  confirmLabel = "Xác nhận",
  destructive = false,
  onConfirm,
}: {
  trigger: ReactElement;
  title: string;
  message: string;
  confirmLabel?: string;
  destructive?: boolean;
  onConfirm: () => void | Promise<void>;
}) {
  const [open, setOpen] = useState(false);
  const [pending, startTransition] = useTransition();

  const confirm = () =>
    startTransition(async () => {
      await onConfirm();
      setOpen(false);
    });

  return (
    <AlertDialog.Root open={open} onOpenChange={(next) => !pending && setOpen(next)}>
      <AlertDialog.Trigger render={trigger} />
      <DialogContent>
        <DialogTitle>{title}</DialogTitle>
        <DialogDescription>{message}</DialogDescription>
        <DialogFooter>
          <DialogClose disabled={pending} render={<Button variant="secondary" />}>
            Hủy
          </DialogClose>
          <Button
            variant={destructive ? "destructive" : "default"}
            disabled={pending}
            onClick={confirm}
          >
            {pending && <Spinner />}
            {confirmLabel}
          </Button>
        </DialogFooter>
      </DialogContent>
    </AlertDialog.Root>
  );
}
