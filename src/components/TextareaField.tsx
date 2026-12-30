import type { ComponentProps } from "react";

type TextareaFieldProps = Omit<ComponentProps<"textarea">, "className" | "rows"> & {
  rows?: 1 | 2 | 4;
};

const baseClass =
  "block w-full min-w-0 resize-none rounded-control border border-border-subtle bg-surface-default px-stack-md py-control-x";

const textClass =
  "typo-preserved-regular-16-6 text-text-primary placeholder:text-text-disabled";

const focusClass = "outline-none focus:border-action-primary";

const rowsClass = {
  1: "h-45",
  2: "h-72",
  4: "h-120",
};

export function TextareaField({ rows = 1, ...props }: TextareaFieldProps) {
  return (
    <textarea
      rows={rows}
      className={`${baseClass} ${textClass} ${focusClass} ${rowsClass[rows]}`}
      {...props}
    />
  );
}
