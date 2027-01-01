import { Badge, type BadgeVariant } from "@/components/ui/badge";

// TODO(#14): thay các kiểu trạng thái bằng kiểu sinh từ OpenAPI.
type StatusMap<Status extends string> = Record<Status, { label: string; variant: BadgeVariant }>;

const accountStatuses: StatusMap<"NORMAL" | "WARNED" | "BLOCKED"> = {
  NORMAL: { label: "Bình thường", variant: "success" },
  WARNED: { label: "Bị cảnh cáo", variant: "warning" },
  BLOCKED: { label: "Bị chặn", variant: "danger" },
};

const itemStatuses: StatusMap<"OPEN" | "CLOSED"> = {
  OPEN: { label: "Open", variant: "success" },
  CLOSED: { label: "Closed", variant: "neutral" },
};

const negotiateStatuses: StatusMap<"PENDING" | "SIGNED" | "COMPLETE" | "CANCEL"> = {
  PENDING: { label: "Pending", variant: "pending" },
  SIGNED: { label: "Signed", variant: "signed" },
  COMPLETE: { label: "Complete", variant: "celebrate" },
  CANCEL: { label: "Cancel", variant: "neutral" },
};

const presentStatuses: StatusMap<"PENDING" | "LIVE" | "ENDED"> = {
  PENDING: { label: "Pending", variant: "pending" },
  LIVE: { label: "Đang diễn ra", variant: "live" },
  ENDED: { label: "Kết thúc", variant: "neutral" },
};

const organizationTypes: StatusMap<"VOLUNTEER" | "SPONSOR"> = {
  VOLUNTEER: { label: "Volunteer", variant: "info" },
  SPONSOR: { label: "Sponsor", variant: "sponsor" },
};

export function AccountStatusBadge({ status }: { status: keyof typeof accountStatuses }) {
  const { label, variant } = accountStatuses[status];
  return <Badge variant={variant}>{label}</Badge>;
}

/** Trạng thái Proposal, Package. `onColor` dùng khi nhãn nằm trên thẻ màu. */
export function ItemStatusBadge({
  status,
  onColor = false,
}: {
  status: keyof typeof itemStatuses;
  onColor?: boolean;
}) {
  const { label, variant } = itemStatuses[status];
  return <Badge variant={onColor && status === "OPEN" ? "on-color" : variant}>{label}</Badge>;
}

export function NegotiateStatusBadge({ status }: { status: keyof typeof negotiateStatuses }) {
  const { label, variant } = negotiateStatuses[status];
  return <Badge variant={variant}>{label}</Badge>;
}

export function PresentStatusBadge({ status }: { status: keyof typeof presentStatuses }) {
  const { label, variant } = presentStatuses[status];
  return <Badge variant={variant}>{label}</Badge>;
}

export function OrganizationTypeBadge({ type }: { type: keyof typeof organizationTypes }) {
  const { label, variant } = organizationTypes[type];
  return <Badge variant={variant}>{label}</Badge>;
}
