import type { ComponentProps, ReactNode } from "react";

type StepButtonProps = Omit<
  ComponentProps<"button">,
  "className" | "children" | "aria-label"
> & {
  icon: ReactNode;
  // 버튼에 글자가 없으므로 화면을 읽어 주는 프로그램이 읽을 이름이 꼭 필요하다
  "aria-label": string;
};

const baseClass =
  "inline-flex size-44 shrink-0 items-center justify-center rounded-control border border-border-default bg-surface-default text-text-primary";

const disabledClass = "disabled:text-text-disabled";

export function StepButton({ icon, type = "button", ...props }: StepButtonProps) {
  return (
    <button type={type} className={`${baseClass} ${disabledClass}`} {...props}>
      {icon}
    </button>
  );
}
