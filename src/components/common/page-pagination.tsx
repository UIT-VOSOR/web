import Link from "next/link";

import { getPageItems } from "@/lib/page-items";

const itemStyles =
  "flex size-9 items-center justify-center rounded-pill border text-small font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action-primary";
const idleStyles = `${itemStyles} border-border-default bg-surface-card text-text-primary`;

/** Phân trang đánh số cho Web admin. `page` tính từ 0 như API quản trị. Web client dùng `LoadMore`. */
export function PagePagination({
  page,
  totalPages,
  getHref,
}: {
  page: number;
  totalPages: number;
  getHref: (page: number) => string;
}) {
  if (totalPages <= 1) return null;

  const step = (target: number, label: string, symbol: string) =>
    target < 0 || target >= totalPages ? (
      <span aria-hidden className={`${idleStyles} opacity-50`}>
        {symbol}
      </span>
    ) : (
      <Link href={getHref(target)} aria-label={label} className={idleStyles}>
        {symbol}
      </Link>
    );

  return (
    <nav aria-label="Phân trang">
      <ul className="flex flex-wrap items-center justify-center gap-1.5">
        <li>{step(page - 1, "Trang trước", "‹")}</li>
        {getPageItems(page, totalPages).map((item) => (
          <li key={item}>
            {typeof item === "string" ? (
              <span aria-hidden className="flex size-9 items-center justify-center text-text-muted">
                …
              </span>
            ) : item === page ? (
              <Link
                href={getHref(item)}
                aria-current="page"
                aria-label={`Trang ${item + 1}`}
                className={`${itemStyles} border-action-primary bg-action-primary text-surface-card`}
              >
                {item + 1}
              </Link>
            ) : (
              <Link href={getHref(item)} aria-label={`Trang ${item + 1}`} className={idleStyles}>
                {item + 1}
              </Link>
            )}
          </li>
        ))}
        <li>{step(page + 1, "Trang sau", "›")}</li>
      </ul>
    </nav>
  );
}
