/** Từ chỉ loại tổ chức, bỏ qua khi lấy chữ viết tắt: "CLB Xanh Hành Động" → "XH". */
const GENERIC_WORDS = new Set(["clb", "đội"]);

export function getInitials(name: string) {
  const words = name.split(/\s+/).filter(Boolean);
  const specific = words.filter((word) => !GENERIC_WORDS.has(word.toLowerCase()));
  return (specific.length > 0 ? specific : words)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join("");
}
