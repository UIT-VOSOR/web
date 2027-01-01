import { expect, test } from "vitest";

import { isActivePath } from "./is-active-path";

test.each([
  ["/", "/", true],
  ["/requests", "/", false],
  ["/requests", "/requests", true],
  ["/requests/sent", "/requests", true],
  ["/admin/support-reports", "/admin/support", false],
])("đang ở %s thì mục %s có sáng: %s", (pathname, href, expected) => {
  expect(isActivePath(pathname, href)).toBe(expected);
});
