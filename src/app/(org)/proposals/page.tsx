import type { Metadata } from "next";

import { ScreenPlaceholder } from "@/components/common/screen-placeholder";

export const metadata: Metadata = { title: "Proposal của tôi" };

export default function Page() {
  return <ScreenPlaceholder title="Proposal của tôi" />;
}
