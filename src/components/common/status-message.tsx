import type { ReactNode } from "react";

/** Khối thông báo giữa trang: 404, lỗi, màn hình chưa có. */
export function StatusMessage({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children?: ReactNode;
}) {
  return (
    <div className="m-auto flex max-w-md flex-col items-center gap-3 px-6 py-16 text-center">
      <h1 className="text-h2 font-bold">{title}</h1>
      <p className="text-text-muted">{description}</p>
      {children && <div className="mt-3 flex flex-wrap justify-center gap-3">{children}</div>}
    </div>
  );
}
