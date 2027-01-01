import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

/** Trạng thái rỗng của danh sách, ví dụ không có kết quả tìm kiếm (MSG 22). */
function Empty({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="empty"
      className={cn(
        "flex w-full flex-col items-center justify-center gap-2 px-6 py-12 text-center",
        className,
      )}
      {...props}
    />
  );
}

function EmptyTitle({ className, ...props }: ComponentProps<"p">) {
  return <p data-slot="empty-title" className={cn("text-h3 font-bold", className)} {...props} />;
}

function EmptyDescription({ className, ...props }: ComponentProps<"p">) {
  return (
    <p
      data-slot="empty-description"
      className={cn("max-w-md text-body text-text-muted", className)}
      {...props}
    />
  );
}

/** Nút hoặc link gợi ý bước tiếp theo. */
function EmptyContent({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="empty-content"
      className={cn("mt-2 flex flex-wrap justify-center gap-2.5", className)}
      {...props}
    />
  );
}

export { Empty, EmptyContent, EmptyDescription, EmptyTitle };
