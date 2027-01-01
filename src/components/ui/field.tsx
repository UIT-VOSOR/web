import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

/** Các ô nhập xếp dọc trong một form. */
function FieldGroup({ className, ...props }: ComponentProps<"div">) {
  return (
    <div data-slot="field-group" className={cn("flex flex-col gap-5", className)} {...props} />
  );
}

/** Nhóm checkbox hoặc radio có tiêu đề chung. */
function FieldSet({ className, ...props }: ComponentProps<"fieldset">) {
  return (
    <fieldset
      data-slot="field-set"
      className={cn("flex min-w-0 flex-col gap-3", className)}
      {...props}
    />
  );
}

function FieldLegend({ className, ...props }: ComponentProps<"legend">) {
  return (
    <legend
      data-slot="field-legend"
      className={cn("mb-3 text-label font-semibold", className)}
      {...props}
    />
  );
}

function Field({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="field" className={cn("flex flex-col gap-1.5", className)} {...props} />;
}

function FieldLabel({ className, ...props }: ComponentProps<"label">) {
  return (
    <label
      data-slot="field-label"
      className={cn("text-label font-semibold text-text-primary", className)}
      {...props}
    />
  );
}

/** Nhãn bọc quanh checkbox hoặc radio, bấm vào chữ cũng chọn được. */
function ChoiceLabel({ className, ...props }: ComponentProps<"label">) {
  return (
    <label
      data-slot="choice-label"
      className={cn(
        "flex w-fit cursor-pointer items-center gap-2.5 text-body has-data-disabled:cursor-not-allowed",
        className,
      )}
      {...props}
    />
  );
}

function FieldDescription({ className, ...props }: ComponentProps<"p">) {
  return (
    <p
      data-slot="field-description"
      className={cn("text-small text-text-muted", className)}
      {...props}
    />
  );
}

function FieldError({ className, ...props }: ComponentProps<"p">) {
  return (
    <p
      role="alert"
      data-slot="field-error"
      className={cn("text-small text-status-danger-text", className)}
      {...props}
    />
  );
}

export {
  ChoiceLabel,
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
};
