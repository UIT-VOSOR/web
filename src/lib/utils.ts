import { createCn } from "cn/config";

/**
 * Gộp class, class sau thắng class trước cùng nhóm.
 * Token riêng trong `globals.css` phải khai báo ở đây; nếu không, `text-body` bị hiểu là màu chữ
 * và biến mất khi đứng cạnh `text-text-muted`.
 */
export const cn = createCn({
  extend: {
    theme: {
      text: ["h1", "h2", "h3", "amount", "body", "label", "small", "cap"],
      radius: ["control", "panel", "card", "pill"],
      shadow: ["floating"],
    },
  },
});
