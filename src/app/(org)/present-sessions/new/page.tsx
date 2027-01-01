import type { Metadata } from "next";

import { ScreenPlaceholder } from "@/components/common/screen-placeholder";

export const metadata: Metadata = { title: "Mở phiên Present" };

export default function Page() {
  return <ScreenPlaceholder title="Mở phiên Present" />;
}
