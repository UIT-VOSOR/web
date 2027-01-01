import { expect, test } from "vitest";

import { getInitials } from "./initials";

test.each([
  ["CLB Xanh Hành Động", "XH"],
  ["Đội Mùa Hè Xanh", "MH"],
  ["Minh Khang Tech", "MK"],
  ["vosor", "V"],
  ["CLB", "C"],
  ["  ", ""],
])("chữ viết tắt của %j là %j", (name, expected) => {
  expect(getInitials(name)).toBe(expected);
});
