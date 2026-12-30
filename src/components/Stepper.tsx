import { useRef } from "react";
import { IconMinus } from "@/components/IconMinus";
import { IconPlus } from "@/components/IconPlus";
import { StepButton } from "@/components/StepButton";

type StepperProps = {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  "aria-labelledby"?: string;
};

export function Stepper({
  value,
  onChange,
  min = 0,
  max,
  "aria-labelledby": labelledBy,
}: StepperProps) {
  const minusButton = useRef<HTMLButtonElement>(null);
  const plusButton = useRef<HTMLButtonElement>(null);

  // 끝까지 가면 누르던 버튼이 꺼지므로, 키보드 위치를 잃지 않게 반대쪽 버튼으로 옮긴다
  function change(next: number) {
    if (next <= min) plusButton.current?.focus();
    if (max !== undefined && next >= max) minusButton.current?.focus();
    onChange(next);
  }

  return (
    <div role="group" aria-labelledby={labelledBy} className="flex items-center gap-stack-sm">
      <StepButton
        ref={minusButton}
        icon={<IconMinus size={20} />}
        aria-label="인원 줄이기"
        disabled={value <= min}
        onClick={() => change(value - 1)}
      />
      <output className="typo-heading-md text-text-strong">{value}명</output>
      <StepButton
        ref={plusButton}
        icon={<IconPlus size={20} />}
        aria-label="인원 늘리기"
        disabled={max !== undefined && value >= max}
        onClick={() => change(value + 1)}
      />
    </div>
  );
}
