/** Khung icon, kích thước và vị trí phần vẽ bên trong, đo từ Figma. File SVG nằm ở `public/icons`. */
const icons = {
  bell: { box: 20, width: 15.9668, height: 15.9667, x: 2.017, y: 1.6 },
  calendar: { box: 18, width: 13.8, height: 14.55, x: 2.1, y: 1.35 },
  chat: { box: 24, width: 17.8, height: 16.8, x: 3.1, y: 4.1 },
  "chevron-down": { box: 16, width: 9.8, height: 5.8, x: 3.1, y: 5.1 },
  "chevron-down-md": { box: 18, width: 10.8, height: 6.3, x: 3.6, y: 5.85 },
  "check-sm": { box: 14, width: 9.96667, height: 7.34167, x: 2.017, y: 3.475 },
  clock: { box: 20, width: 16.8, height: 16.8, x: 1.6, y: 1.6 },
  close: { box: 20, width: 11.8, height: 11.8, x: 4.1, y: 4.1 },
  "close-lg": { box: 26, width: 14.8, height: 14.8, x: 5.6, y: 5.6 },
  "close-md": { box: 22, width: 12.8, height: 12.8, x: 4.6, y: 4.6 },
  edit: { box: 24, width: 17.8, height: 17.8, x: 3.1, y: 3.1 },
  file: { box: 20, width: 11.8, height: 16.8, x: 4.1, y: 1.6 },
  home: { box: 24, width: 17.8, height: 17.8, x: 3.1, y: 3.1 },
  play: { box: 20, width: 10.9667, height: 13.4667, x: 5.767, y: 3.267 },
  "play-lg": { box: 24, width: 12.8, height: 15.8, x: 7.1, y: 4.1 },
  plus: { box: 26, width: 16.9667, height: 16.9667, x: 4.517, y: 4.517 },
  search: { box: 18, width: 13.8, height: 13.8, x: 2.1, y: 2.1 },
  "sign-out": { box: 20, width: 13.4667, height: 15.1333, x: 3.267, y: 2.433 },
  spark: { box: 26, width: 21.3, height: 21.3, x: 2.35, y: 2.35 },
  "spark-sm": { box: 20, width: 16.8, height: 16.8, x: 1.6, y: 1.6 },
  user: { box: 20, width: 15.1338, height: 15.1335, x: 2.433, y: 2.433 },
  "user-plus": { box: 24, width: 21.3002, height: 17.8002, x: 1.6, y: 3.1 },
} as const;

export type IconName = keyof typeof icons;

/** Icon trang trí theo Figma; dùng SVG làm mask để lấy màu chữ hiện tại (`text-*`). */
export function Icon({
  name,
  size,
  className = "",
}: {
  name: IconName;
  /** Cạnh khung icon (px), mặc định theo Figma. */
  size?: number;
  className?: string;
}) {
  const icon = icons[name];
  const scale = (size ?? icon.box) / icon.box;
  const edge = icon.box * scale;

  return (
    <span
      aria-hidden
      className={`inline-block shrink-0 bg-current ${className}`}
      style={{
        width: edge,
        height: edge,
        maskImage: `url(/icons/${name}.svg)`,
        maskRepeat: "no-repeat",
        maskSize: `${icon.width * scale}px ${icon.height * scale}px`,
        maskPosition: `${icon.x * scale}px ${icon.y * scale}px`,
      }}
    />
  );
}
