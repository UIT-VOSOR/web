import type { Metadata } from "next";

import { ScreenPlaceholder } from "@/components/common/screen-placeholder";

export const metadata: Metadata = { title: "Phiên Present của tôi" };

export default function Page() {
  return <ScreenPlaceholder title="Phiên Present của tôi" />;
}
