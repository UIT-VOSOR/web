import { expect, test } from "vitest";

import { getPageItems } from "./page-items";

test.each([
  [0, 3, [0, 1, 2]],
  [3, 7, [0, 1, 2, 3, 4, 5, 6]],
  [0, 20, [0, 1, 2, 3, 4, "gap-end", 19]],
  [10, 20, [0, "gap-start", 9, 10, 11, "gap-end", 19]],
  [19, 20, [0, "gap-start", 15, 16, 17, 18, 19]],
])("trang %i trên %i", (page, totalPages, expected) => {
  expect(getPageItems(page, totalPages)).toEqual(expected);
});
