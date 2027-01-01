import Image from "next/image";

/** Tick xanh cạnh tên tổ chức đã xác minh. */
export function VerifiedMark() {
  return (
    <Image
      src="/icons/verified.svg"
      alt="Đã xác minh"
      title="Đã xác minh"
      width={18}
      height={18}
      unoptimized
      className="shrink-0"
    />
  );
}
