import type { ComponentProps } from "react";

type InputFieldProps = Omit<ComponentProps<"input">, "className">;

const baseClass =
  "h-45 w-full min-w-0 rounded-control border border-border-subtle bg-surface-default px-stack-md";

const textClass =
  "typo-preserved-regular-16-6 text-text-primary placeholder:text-text-disabled";

const focusClass = "outline-none focus:border-action-primary";

export function InputField(props: InputFieldProps) {
  return <input className={`${baseClass} ${textClass} ${focusClass}`} {...props} />;
}
