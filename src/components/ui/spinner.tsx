import { SpinnerIcon } from "@phosphor-icons/react/dist/ssr";

/** Biểu tượng đang xử lý, chỉ để trang trí; chữ bên cạnh nói rõ trạng thái. */
export function Spinner({ size = 18 }: { size?: number }) {
  return <SpinnerIcon aria-hidden size={size} weight="bold" className="shrink-0 animate-spin" />;
}
