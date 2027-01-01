import type { Metadata } from "next";

import { ScreenPlaceholder } from "@/components/common/screen-placeholder";

export const metadata: Metadata = { title: "Đăng nhập" };

export default function Page() {
  return <ScreenPlaceholder title="Đăng nhập" />;
}
