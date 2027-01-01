"use client";

import { Select as SelectPrimitive } from "@base-ui/react/select";

import { Icon } from "@/components/common/icon";
import { cn } from "@/lib/utils";

/** Truyền `items` ({ value, label }[]) để ô chọn hiển thị nhãn thay vì giá trị. */
const Select = SelectPrimitive.Root;

function SelectTrigger({
  className,
  children,
  ...props
}: Omit<SelectPrimitive.Trigger.Props, "className"> & { className?: string }) {
  return (
    <SelectPrimitive.Trigger
      data-slot="select-trigger"
      className={cn(
        "flex h-[46px] w-full min-w-0 cursor-pointer items-center justify-between gap-2.5 rounded-control border border-border-control bg-surface-card px-[18px] text-left text-body text-text-primary outline-none focus-visible:border-action-primary focus-visible:ring-1 focus-visible:ring-action-primary disabled:cursor-not-allowed disabled:bg-surface-subtle disabled:text-text-muted aria-invalid:border-status-live aria-invalid:focus-visible:ring-status-live data-placeholder:text-text-muted",
        className,
      )}
      {...props}
    >
      {children}
      <SelectPrimitive.Icon render={<Icon name="chevron-down-md" className="text-text-muted" />} />
    </SelectPrimitive.Trigger>
  );
}

function SelectValue({
  className,
  ...props
}: Omit<SelectPrimitive.Value.Props, "className"> & { className?: string }) {
  return (
    <SelectPrimitive.Value
      data-slot="select-value"
      className={cn("min-w-0 flex-1 truncate", className)}
      {...props}
    />
  );
}

function SelectContent({
  className,
  children,
  ...props
}: Omit<SelectPrimitive.Popup.Props, "className"> & { className?: string }) {
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Positioner
        sideOffset={4}
        alignItemWithTrigger={false}
        className="isolate z-50"
      >
        <SelectPrimitive.Popup
          data-slot="select-content"
          className={cn(
            "max-h-(--available-height) w-(--anchor-width) min-w-36 overflow-y-auto rounded-panel border border-border-control bg-surface-card p-1.5 text-text-primary shadow-floating outline-none",
            className,
          )}
          {...props}
        >
          <SelectPrimitive.List>{children}</SelectPrimitive.List>
        </SelectPrimitive.Popup>
      </SelectPrimitive.Positioner>
    </SelectPrimitive.Portal>
  );
}

const SelectGroup = SelectPrimitive.Group;

function SelectItem({
  className,
  children,
  ...props
}: Omit<SelectPrimitive.Item.Props, "className"> & { className?: string }) {
  return (
    <SelectPrimitive.Item
      data-slot="select-item"
      className={cn(
        "flex cursor-pointer items-center justify-between gap-2 rounded-control px-3 py-2 text-body outline-none select-none data-highlighted:bg-surface-volunteer data-disabled:cursor-not-allowed data-disabled:text-text-muted",
        className,
      )}
      {...props}
    >
      <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
      <SelectPrimitive.ItemIndicator>
        <Icon name="check-sm" className="text-action-primary" />
      </SelectPrimitive.ItemIndicator>
    </SelectPrimitive.Item>
  );
}

export { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue };
