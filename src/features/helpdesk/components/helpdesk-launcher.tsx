"use client";

import { Dialog } from "@base-ui/react/dialog";

import { Icon } from "@/components/common/icon";

/**
 * Nút trợ lý AI nổi và khung Helpdesk (V59), hiển thị với mọi người xem, kể cả Khách.
 * Nội dung hội thoại làm ở Phase 5.
 */
export function HelpdeskLauncher({ aboveCreateButton }: { aboveCreateButton: boolean }) {
  return (
    // Không khóa trang: người dùng vẫn xem và thao tác phía sau khi khung đang mở.
    <Dialog.Root modal={false} disablePointerDismissal>
      <Dialog.Trigger
        aria-label="Mở trợ lý AI"
        className="pointer-events-auto flex size-[60px] cursor-pointer items-center justify-center rounded-pill border border-border-control bg-surface-card text-action-primary data-popup-open:invisible"
      >
        <Icon name="spark" />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Popup
          className={`fixed right-4 z-30 flex h-[600px] max-h-[calc(100dvh-136px)] w-[400px] max-w-[calc(100vw-32px)] flex-col overflow-hidden rounded-card border border-border-control bg-surface-card text-text-primary shadow-floating outline-none md:right-10 ${
            aboveCreateButton ? "bottom-[104px]" : "bottom-8"
          }`}
        >
          <div className="flex items-center gap-2.5 border-b border-border-default px-4 py-3.5">
            <span className="flex size-9 items-center justify-center rounded-pill bg-surface-volunteer text-action-primary">
              <Icon name="spark-sm" />
            </span>
            <div className="min-w-0 flex-1">
              <Dialog.Title className="text-body font-semibold">Helpdesk</Dialog.Title>
              <Dialog.Description className="text-cap text-text-muted">
                Trợ lý AI · chỉ đọc dữ liệu bạn được xem
              </Dialog.Description>
            </div>
            <Dialog.Close
              aria-label="Đóng trợ lý AI"
              className="flex cursor-pointer text-text-muted"
            >
              <Icon name="close" />
            </Dialog.Close>
          </div>
          <p className="m-auto p-4 text-center text-text-muted">Trợ lý AI đang được xây dựng.</p>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
