"use client";

import { ErrorState } from "@/components/common/error-state";

import "./globals.css";

/** Thay cho layout gốc khi chính layout gốc gặp lỗi, nên phải tự có html và body. */
export default function GlobalError(props: { error: unknown; retry: () => void }) {
  return (
    <html lang="vi">
      <body className="flex min-h-dvh flex-col">
        <title>Lỗi | VOSOR</title>
        <ErrorState {...props} />
      </body>
    </html>
  );
}
