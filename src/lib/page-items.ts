/** Các số trang cần hiện (từ 0): trang đầu, trang cuối và quanh trang hiện tại; chỗ bỏ qua là chuỗi. */
export function getPageItems(
  page: number,
  totalPages: number,
): (number | "gap-start" | "gap-end")[] {
  const last = totalPages - 1;
  if (totalPages <= 7) return Array.from({ length: totalPages }, (_, index) => index);

  const start = Math.max(1, Math.min(page - 1, last - 4));
  const end = Math.min(last - 1, Math.max(page + 1, 4));
  const middle = Array.from({ length: end - start + 1 }, (_, index) => start + index);

  return [
    0,
    ...(start > 1 ? (["gap-start"] as const) : []),
    ...middle,
    ...(end < last - 1 ? (["gap-end"] as const) : []),
    last,
  ];
}
