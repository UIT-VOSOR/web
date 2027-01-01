import type { Metadata } from "next";

import { ScreenPlaceholder } from "@/components/common/screen-placeholder";

export const metadata: Metadata = { title: "Marketplace" };

export default function Page() {
  return <ScreenPlaceholder title="Marketplace" />;
}
