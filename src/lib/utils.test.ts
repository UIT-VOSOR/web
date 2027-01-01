import { expect, test } from "vitest";

import { cn } from "./utils";

test("cỡ chữ của VOSOR không bị màu chữ ghi đè", () => {
  expect(cn("text-body", "text-text-muted")).toBe("text-body text-text-muted");
  expect(cn("text-body text-text-muted", "text-small")).toBe("text-text-muted text-small");
});

test("bo góc và bóng của VOSOR gộp đúng nhóm", () => {
  expect(cn("rounded-control", "rounded-pill")).toBe("rounded-pill");
  expect(cn("shadow-floating", "shadow-none")).toBe("shadow-none");
});
