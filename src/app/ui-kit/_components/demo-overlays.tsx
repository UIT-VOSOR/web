"use client";

import { useState } from "react";

import { ConfirmDialog } from "@/components/common/confirm-dialog";
import { LoadMore } from "@/components/common/load-more";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { showToast } from "@/components/ui/toast";
import { msg } from "@/lib/messages";

const wait = () => new Promise((resolve) => setTimeout(resolve, 600));

export function DemoOverlays() {
  const [cursor, setCursor] = useState<string | null>("trang-2");
  const [pending, setPending] = useState(false);

  return (
    <>
      <Dialog>
        <DialogTrigger render={<Button variant="secondary" />}>Mở hộp thoại</DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Gửi yêu cầu xác minh</DialogTitle>
          </DialogHeader>
          <DialogDescription>
            Quản trị viên sẽ xác thực tổ chức bên ngoài nền tảng và gửi kết quả qua thông báo,
            email.
          </DialogDescription>
          <DialogFooter>
            <DialogClose render={<Button variant="secondary" />}>Hủy</DialogClose>
            <DialogClose render={<Button />}>Gửi</DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <ConfirmDialog
        trigger={<Button variant="destructive">Xóa bài đăng</Button>}
        title="Xóa bài đăng"
        message={msg(28)}
        confirmLabel="Xóa"
        destructive
        onConfirm={async () => {
          await wait();
          showToast("success", msg(30));
        }}
      />
      <Button variant="ghost" onClick={() => showToast("error", msg(42))}>
        Báo lỗi
      </Button>
      <Button variant="ghost" onClick={() => showToast("warning", msg(56))}>
        Cảnh báo
      </Button>
      <Button variant="ghost" onClick={() => showToast("info", msg(20))}>
        Thông tin
      </Button>
      <LoadMore
        nextCursor={cursor}
        pending={pending}
        onLoadMore={async () => {
          setPending(true);
          await wait();
          setPending(false);
          setCursor(null);
        }}
      />
    </>
  );
}
