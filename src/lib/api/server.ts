import "server-only";

import { cookies, headers } from "next/headers";
import { cache } from "react";

import { createApiClient } from "./client";
import type { paths as AdminPaths } from "./schema/admin";
import type { paths as PublicPaths } from "./schema/public";

/** Tên cookie phiên do Backend phát hành; tổ chức và Quản trị viên tách biệt (C-SCO-03). */
export const SESSION_COOKIE = "vosor_session";
export const ADMIN_SESSION_COOKIE = "vosor_admin_session";

function backendUrl() {
  const url = process.env.BACKEND_URL;
  if (!url) throw new Error("Thiếu biến môi trường BACKEND_URL, xem .env.example.");
  return url;
}

/**
 * Header gửi thay người dùng. Chỉ chuyển đúng cookie phiên cần dùng, và gửi bằng `Cookie` thay vì
 * `Authorization`: Backend coi `Authorization` là Mobile app và từ chối thanh toán (MSG 55).
 */
async function forwardedHeaders(cookieName: string) {
  const forwarded: Record<string, string> = {};

  const token = (await cookies()).get(cookieName)?.value;
  // Giá trị lạ (do người dùng tự sửa) có thể chèn thêm cookie khác, nên bỏ qua.
  if (token && /^[\w.~+/=-]+$/.test(token)) forwarded.Cookie = `${cookieName}=${token}`;

  // Backend giới hạn tần suất theo IP. Không có IP thật thì mọi Khách bị tính chung vào IP của máy chủ Web.
  const secret = process.env.WEB_PROXY_SECRET;
  const clientIp = (await headers()).get("cf-connecting-ip");
  if (secret && clientIp) {
    forwarded["X-Vosor-Proxy-Secret"] = secret;
    forwarded["X-Vosor-Client-Ip"] = clientIp;
  }
  return forwarded;
}

/**
 * API người dùng, gọi bằng phiên của người đang xem (hoặc Khách). Dùng trong Server Component và Server Action.
 *
 * Dữ liệu phụ thuộc người xem (BR05) nên không bao giờ cache chung: luôn `no-store`, và vì đọc cookie nên
 * Next.js báo lỗi nếu gọi trong `use cache`.
 */
export const getApi = cache(async () =>
  createApiClient<PublicPaths>({
    baseUrl: backendUrl(),
    cache: "no-store",
    headers: await forwardedHeaders(SESSION_COOKIE),
  }),
);

/** API quản trị, gọi bằng phiên Quản trị viên. Không cache, như `getApi`. */
export const getAdminApi = cache(async () =>
  createApiClient<AdminPaths>({
    baseUrl: backendUrl(),
    cache: "no-store",
    headers: await forwardedHeaders(ADMIN_SESSION_COOKIE),
  }),
);

/**
 * API người dùng, luôn gọi như Khách. Chỉ dùng trong hàm `use cache`, cho nội dung công khai giống nhau với
 * mọi người, ví dụ danh mục lĩnh vực.
 */
export function getGuestApi() {
  return createApiClient<PublicPaths>({ baseUrl: backendUrl() });
}
