import type { Metadata } from "next";

import { ScreenPlaceholder } from "@/components/common/screen-placeholder";

export const metadata: Metadata = { title: "Yêu cầu đã gửi" };

export default function Page() {
  return <ScreenPlaceholder title="Yêu cầu đã gửi" />;
}
