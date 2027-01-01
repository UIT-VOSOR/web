import type { Metadata } from "next";

import { ScreenPlaceholder } from "@/components/common/screen-placeholder";

export const metadata: Metadata = { title: "Báo cáo vi phạm" };

export default function Page() {
  return <ScreenPlaceholder title="Báo cáo vi phạm" />;
}
