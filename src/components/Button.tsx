import type { ComponentProps } from "react";

type ButtonSize = "sm" | "md" | "lg";

type ButtonProps = Omit<ComponentProps<"button">, "className"> & {
  size?: ButtonSize;
};

const baseClass =
  "inline-flex items-center justify-center whitespace-nowrap rounded-control px-control-y text-text-inverse";

// 마우스를 올리면 원래 배경 위에 반투명한 파란색을 한 겹 덮는다
const hoverClass =
  "enabled:hover:bg-linear-to-r enabled:hover:from-action-hover-overlay enabled:hover:to-action-hover-overlay";

const disabledClass = "disabled:bg-border-subtle";

const sizeClass: Record<ButtonSize, string> = {
  sm: "h-28 bg-action-primary typo-label-md",
  md: "h-48 bg-text-secondary typo-label-md",
  lg: "h-52 bg-action-primary typo-label-lg",
};

export function Button({ size = "sm", type = "button", ...props }: ButtonProps) {
  return (
    <button
      type={type}
      className={`${baseClass} ${hoverClass} ${disabledClass} ${sizeClass[size]}`}
      {...props}
    />
  );
}
