"use client";

import { Toast as ToastPrimitive } from "@base-ui/react/toast";
import { CheckCircleIcon, InfoIcon, WarningIcon, XCircleIcon } from "@phosphor-icons/react";

import { Icon } from "@/components/common/icon";
import { cn } from "@/lib/utils";

type ToastType = "success" | "error" | "warning" | "info";

const manager = ToastPrimitive.createToastManager();

/** Hiện thông báo tự ẩn sau 5 giây, ví dụ `showToast("success", msg(19))`. Chỉ gọi ở phía client. */
export function showToast(type: ToastType, title: string) {
  return manager.add({ type, title, priority: type === "error" ? "high" : "low" });
}

const icons = {
  success: { Glyph: CheckCircleIcon, color: "text-status-success-text" },
  error: { Glyph: XCircleIcon, color: "text-status-danger-text" },
  warning: { Glyph: WarningIcon, color: "text-status-warning-text" },
  info: { Glyph: InfoIcon, color: "text-status-signed-text" },
};

/** Vùng thông báo ở góc trên bên phải, đặt một lần trong layout gốc. */
export function Toaster() {
  return (
    <ToastPrimitive.Provider toastManager={manager} timeout={5000}>
      <ToastPrimitive.Portal>
        <ToastPrimitive.Viewport className="fixed top-[92px] right-4 left-4 z-60 mx-auto max-w-[380px] outline-none sm:left-auto sm:mx-0 sm:w-[380px] md:right-10">
          <ToastList />
        </ToastPrimitive.Viewport>
      </ToastPrimitive.Portal>
    </ToastPrimitive.Provider>
  );
}

function ToastList() {
  const { toasts } = ToastPrimitive.useToastManager();

  return toasts.map((toast) => {
    const { Glyph, color } = icons[(toast.type as ToastType | undefined) ?? "info"];

    return (
      <ToastPrimitive.Root
        key={toast.id}
        toast={toast}
        swipeDirection={["up", "right"]}
        className={cn(
          "absolute top-0 right-0 z-[calc(1000-var(--toast-index))] w-full origin-top rounded-card border border-border-default bg-surface-card text-text-primary shadow-floating",
          "[--gap:12px] [--peek:12px] [--scale:calc(max(0,1-(var(--toast-index)*0.1)))]",
          "h-(--toast-frontmost-height,var(--toast-height)) transition-[transform,opacity,height] duration-300",
          "[transform:translate(var(--toast-swipe-movement-x),calc(var(--toast-swipe-movement-y)+var(--toast-index)*var(--peek)+(1-var(--scale))*var(--toast-frontmost-height,var(--toast-height))))_scale(var(--scale))]",
          "data-expanded:h-(--toast-height) data-expanded:[transform:translate(var(--toast-swipe-movement-x),calc(var(--toast-offset-y)+var(--toast-index)*var(--gap)+var(--toast-swipe-movement-y)))]",
          // Phủ khoảng hở giữa các thông báo để danh sách không tự thu lại khi rê chuột qua.
          "after:absolute after:top-full after:left-0 after:h-[calc(var(--gap)+1px)] after:w-full after:content-['']",
          "data-ending-style:opacity-0 data-limited:opacity-0 data-starting-style:opacity-0",
        )}
      >
        <ToastPrimitive.Content className="flex h-full items-start gap-3 overflow-hidden p-4 transition-opacity data-behind:opacity-0 data-expanded:opacity-100">
          <Glyph aria-hidden size={22} weight="fill" className={cn("shrink-0", color)} />
          <ToastPrimitive.Title
            render={<p />}
            className="min-w-0 flex-1 text-body wrap-break-word"
          />
          <ToastPrimitive.Close
            aria-label="Đóng thông báo"
            className="flex shrink-0 cursor-pointer rounded-control text-text-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action-primary"
          >
            <Icon name="close-md" />
          </ToastPrimitive.Close>
        </ToastPrimitive.Content>
      </ToastPrimitive.Root>
    );
  });
}
