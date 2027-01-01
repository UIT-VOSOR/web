"use client";

import { useEffect } from "react";

import { buttonStyles } from "./button-link";
import { StatusMessage } from "./status-message";

/**
 * Giao diện cho `error.tsx`. Bản production che nội dung lỗi phía server nên không phân biệt được nguyên nhân;
 * lời nhắn dùng chung cho cả lỗi bất ngờ và Backend không phản hồi.
 */
export function ErrorState({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <StatusMessage
      title="Không tải được trang"
      description="Hệ thống đang gặp sự cố hoặc không phản hồi. Vui lòng thử lại sau ít phút."
    >
      <button type="button" onClick={() => retry()} className={buttonStyles("primary")}>
        Thử lại
      </button>
    </StatusMessage>
  );
}
