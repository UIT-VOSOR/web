import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

/** Bảng theo Figma; màn hình hẹp thì cuộn ngang trong khung. */
function Table({ className, ...props }: ComponentProps<"table">) {
  return (
    <div
      data-slot="table-container"
      className="relative w-full overflow-x-auto rounded-card border border-border-default bg-surface-card"
    >
      <table
        data-slot="table"
        className={cn("w-full border-collapse text-left text-body", className)}
        {...props}
      />
    </div>
  );
}

function TableHeader({ className, ...props }: ComponentProps<"thead">) {
  return (
    <thead data-slot="table-header" className={cn("bg-surface-subtle", className)} {...props} />
  );
}

function TableBody(props: ComponentProps<"tbody">) {
  return <tbody data-slot="table-body" {...props} />;
}

function TableRow({ className, ...props }: ComponentProps<"tr">) {
  return (
    <tr
      data-slot="table-row"
      className={cn("in-[tbody]:border-t in-[tbody]:border-border-default", className)}
      {...props}
    />
  );
}

const cellPadding = "px-2 first:pl-5 last:pr-5";

function TableHead({ className, ...props }: ComponentProps<"th">) {
  return (
    <th
      scope="col"
      data-slot="table-head"
      className={cn(
        "py-3 text-small font-semibold whitespace-nowrap text-text-muted",
        cellPadding,
        className,
      )}
      {...props}
    />
  );
}

function TableCell({ className, ...props }: ComponentProps<"td">) {
  return (
    <td
      data-slot="table-cell"
      className={cn(
        "h-[60px] py-2.5 align-middle in-data-[area=admin]:h-[54px] in-data-[area=admin]:py-2",
        cellPadding,
        className,
      )}
      {...props}
    />
  );
}

export { Table, TableBody, TableCell, TableHead, TableHeader, TableRow };
