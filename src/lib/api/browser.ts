import { createApiClient } from "./client";
import type { paths as AdminPaths } from "./schema/admin";
import type { paths as PublicPaths } from "./schema/public";

/**
 * Client cho Client Component, chỉ dùng khi không gọi được qua Server Component hoặc Server Action
 * (ví dụ "Xem thêm", chat). Trình duyệt tự gửi cookie HttpOnly tới Backend; JavaScript không đọc được token.
 */
const options = {
  baseUrl: process.env.NEXT_PUBLIC_BACKEND_URL,
  credentials: "include",
  cache: "no-store",
} as const;

export const browserApi = createApiClient<PublicPaths>(options);
export const browserAdminApi = createApiClient<AdminPaths>(options);
