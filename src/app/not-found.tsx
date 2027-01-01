import type { Metadata } from "next";

import { ButtonLink } from "@/components/common/button-link";
import { StatusMessage } from "@/components/common/status-message";
import { routes } from "@/lib/routes";

export const metadata: Metadata = { title: "Không tìm thấy trang" };

export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col">
      <StatusMessage
        title="Không tìm thấy trang"
        description="Trang không tồn tại, đã bị xóa hoặc bạn không có quyền xem."
      >
        <ButtonLink href={routes.marketplace}>Về Trang chủ</ButtonLink>
      </StatusMessage>
    </main>
  );
}
