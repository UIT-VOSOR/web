import createClient, { type Client, type ClientOptions } from "openapi-fetch";

import { ApiError, toApiError } from "./api-error";

/** Phần cấu hình chung của client phía server và trình duyệt. Code tính năng dùng `server.ts` hoặc `browser.ts`. */
export function createApiClient<Paths extends object>(options: ClientOptions): Client<Paths> {
  const client = createClient<Paths>(options);
  client.use({
    onError({ error }) {
      // `fetch` ném TypeError khi không kết nối được. Lỗi khác (kể cả tín hiệu nội bộ của Next.js) giữ nguyên.
      if (error instanceof TypeError) {
        return new ApiError({ status: 0, code: "NETWORK_ERROR" }, { cause: error });
      }
    },
  });
  return client;
}

/**
 * Lấy dữ liệu của một lời gọi, lỗi thì ném `ApiError`:
 *
 *     const post = await unwrap(api.GET("/api/v1/posts/{postId}", { params: { path: { postId } } }));
 */
export async function unwrap<Data>(
  request: Promise<{ data?: Data; error?: unknown; response: Response }>,
): Promise<Data> {
  const { data, error, response } = await request;
  if (!response.ok) throw toApiError(response.status, error);
  return data as Data;
}
