/** Mục điều hướng có đang mở không, tính cả trang con; "/" chỉ khớp đúng Trang chủ. */
export function isActivePath(pathname: string, href: string) {
  return pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));
}
