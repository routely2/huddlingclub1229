import type { ComponentProps } from "react";

type RadioProps = Omit<ComponentProps<"input">, "className" | "type">;

const circleClass =
  "pointer-events-none relative size-20 rounded-pill border-2 border-text-tertiary bg-surface-default";

// 선택하면 테두리가 두꺼워지고 가운데에 8px 흰 점이 남는다
const checkedClass = "peer-checked:border-6 peer-checked:border-action-primary";

const disabledClass = "peer-disabled:border-text-disabled";

export function Radio(props: RadioProps) {
  return (
    <span className="relative inline-flex size-48 shrink-0 items-center justify-center">
      {/* 실제 라디오는 투명하게 48px 전체를 덮어서 누르기 쉽다 */}
      <input type="radio" className="peer absolute inset-0 size-full appearance-none" {...props} />
      <span className={`${circleClass} ${checkedClass} ${disabledClass}`} />
    </span>
  );
}
