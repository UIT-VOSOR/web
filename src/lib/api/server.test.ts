// @vitest-environment node
import { createServer, type IncomingHttpHeaders, type Server } from "node:http";
import type { AddressInfo } from "node:net";

import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";

import { unwrap } from "./client";
import { getAdminApi, getApi, getGuestApi } from "./server";

const request = vi.hoisted(() => ({
  cookies: {} as Record<string, string>,
  headers: {} as Record<string, string>,
}));

vi.mock("server-only", () => ({}));
vi.mock("next/headers", () => ({
  cookies: async () => ({
    get: (name: string) => name in request.cookies && { value: request.cookies[name] },
  }),
  headers: async () => new Headers(request.headers),
}));

/** Backend giả: ghi lại header nhận được và trả về `reply`. */
let backend: Server;
let received: IncomingHttpHeaders;
let reply: { status: number; body?: unknown };

beforeAll(async () => {
  backend = createServer((incoming, response) => {
    received = incoming.headers;
    response.writeHead(reply.status, { "Content-Type": "application/json" });
    response.end(reply.body === undefined ? undefined : JSON.stringify(reply.body));
  });
  await new Promise<void>((resolve) => backend.listen(0, "127.0.0.1", resolve));
});
afterAll(() => new Promise((resolve) => backend.close(resolve)));

beforeEach(() => {
  request.cookies = { vosor_session: "org.token", vosor_admin_session: "admin.token", other: "x" };
  request.headers = { "cf-connecting-ip": "203.0.113.7" };
  reply = { status: 200, body: [] };
  vi.stubEnv("BACKEND_URL", `http://127.0.0.1:${(backend.address() as AddressInfo).port}`);
});
afterEach(() => vi.unstubAllEnvs());

describe("API client phía server", () => {
  it("chỉ chuyển tiếp cookie phiên của đúng khu, không dùng Authorization", async () => {
    await unwrap((await getApi()).GET("/api/v1/fields"));
    expect(received.cookie).toBe("vosor_session=org.token");
    expect(received.authorization).toBeUndefined();

    await unwrap((await getAdminApi()).GET("/api/v1/admin/fields"));
    expect(received.cookie).toBe("vosor_admin_session=admin.token");
  });

  it("bỏ qua cookie có ký tự lạ", async () => {
    request.cookies.vosor_session = "x; vosor_admin_session=y";
    await unwrap((await getApi()).GET("/api/v1/fields"));
    expect(received.cookie).toBeUndefined();
  });

  it("chỉ gửi IP người dùng khi có khóa dùng chung", async () => {
    await unwrap((await getApi()).GET("/api/v1/fields"));
    expect(received["x-vosor-client-ip"]).toBeUndefined();

    vi.stubEnv("WEB_PROXY_SECRET", "khoa");
    await unwrap((await getApi()).GET("/api/v1/fields"));
    expect(received["x-vosor-client-ip"]).toBe("203.0.113.7");
    expect(received["x-vosor-proxy-secret"]).toBe("khoa");
  });

  it("getGuestApi không gửi phiên", async () => {
    await unwrap(getGuestApi().GET("/api/v1/fields"));
    expect(received.cookie).toBeUndefined();
  });

  it("trả dữ liệu, chấp nhận response rỗng", async () => {
    reply = { status: 200, body: [{ id: 1, name: "Giáo dục" }] };
    expect(await unwrap(getGuestApi().GET("/api/v1/fields"))).toEqual(reply.body);

    reply = { status: 204 };
    const logout = (await getApi()).DELETE("/api/v1/me/portfolio/logo");
    await expect(unwrap(logout)).resolves.not.toThrow();
  });

  it("ném ApiError theo ProblemDetail và khi Backend không phản hồi", async () => {
    reply = { status: 409, body: { code: "FIELD_IN_USE", status: 409 } };
    await expect(unwrap(getGuestApi().GET("/api/v1/fields"))).rejects.toMatchObject({
      name: "ApiError",
      code: "FIELD_IN_USE",
    });

    vi.stubEnv("BACKEND_URL", "http://127.0.0.1:1");
    await expect(unwrap(getGuestApi().GET("/api/v1/fields"))).rejects.toMatchObject({
      code: "NETWORK_ERROR",
    });
  });
});
