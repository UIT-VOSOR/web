import Image from "next/image";

/** Logo VOSOR; màu chữ theo nền, đặt bằng `text-*` ở phần tử cha. */
export function Logo({ wordmarkClassName = "" }: { wordmarkClassName?: string }) {
  return (
    <span className="flex items-center gap-[7px]">
      <Image src="/brand/logo-mark.svg" alt="" width={38} height={24} unoptimized />
      <span className={`font-brand text-h2 font-extrabold ${wordmarkClassName}`}>VOSOR</span>
    </span>
  );
}
