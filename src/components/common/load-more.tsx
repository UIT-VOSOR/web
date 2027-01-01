"use client";

import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";

/** Nút “Xem thêm” cho danh sách phân trang theo con trỏ; tự ẩn khi hết dữ liệu (`nextCursor` là null). */
export function LoadMore({
  nextCursor,
  pending,
  onLoadMore,
}: {
  nextCursor: string | null;
  pending: boolean;
  onLoadMore: (cursor: string) => void;
}) {
  if (nextCursor === null) return null;

  return (
    <div className="flex justify-center">
      <Button variant="secondary" disabled={pending} onClick={() => onLoadMore(nextCursor)}>
        {pending && <Spinner />}
        {pending ? "Đang tải…" : "Xem thêm"}
      </Button>
    </div>
  );
}
