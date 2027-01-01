import type { Metadata } from "next";

import { ScreenPlaceholder } from "@/components/common/screen-placeholder";

export const metadata: Metadata = { title: "Ticket của tôi" };

export default function Page() {
  return <ScreenPlaceholder title="Ticket của tôi" />;
}
