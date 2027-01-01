import type { Metadata } from "next";

import { ScreenPlaceholder } from "@/components/common/screen-placeholder";

export const metadata: Metadata = { title: "Thông báo" };

export default function Page() {
  return <ScreenPlaceholder title="Thông báo" />;
}
