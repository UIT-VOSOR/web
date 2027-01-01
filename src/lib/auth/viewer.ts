import "server-only";

import { connection } from "next/server";
import { cache } from "react";

/** Tổ chức đang đăng nhập, chỉ gồm phần giao diện cần; không chứa token. */
export type Viewer = {
  role: "VOLUNTEER" | "SPONSOR";
  isBlocked: boolean;
  name: string;
  email: string;
};

const DEV_VIEWERS: Record<string, Viewer> = {
  VOLUNTEER: {
    role: "VOLUNTEER",
    isBlocked: false,
    name: "CLB Xanh Hành Động",
    email: "volunteer@example.com",
  },
  SPONSOR: {
    role: "SPONSOR",
    isBlocked: false,
    name: "Minh Khang Tech",
    email: "sponsor@example.com",
  },
};

/**
 * Người đang xem Web client, `null` là Khách.
 *
 * TODO(#15): đọc cookie phiên và gọi Backend. Hiện luôn là Khách, trừ khi đặt DEV_VIEWER lúc chạy `npm run dev`.
 */
export const getViewer = cache(async (): Promise<Viewer | null> => {
  // Người xem chỉ biết được khi có request, không được prerender vào phần tĩnh dùng chung.
  await connection();

  if (process.env.NODE_ENV !== "development") return null;

  const [role, blocked] = (process.env.DEV_VIEWER ?? "").split("_");
  const viewer = DEV_VIEWERS[role];
  return viewer ? { ...viewer, isBlocked: blocked === "BLOCKED" } : null;
});
