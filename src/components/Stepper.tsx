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
  return (
    <div role="group" aria-labelledby={labelledBy} className="flex items-center gap-stack-sm">
      <StepButton
        icon={<IconMinus size={20} />}
        aria-label="인원 줄이기"
        disabled={value <= min}
        onClick={() => onChange(value - 1)}
      />
      <output className="typo-heading-md text-text-strong">{value}명</output>
      <StepButton
        icon={<IconPlus size={20} />}
        aria-label="인원 늘리기"
        disabled={max !== undefined && value >= max}
        onClick={() => onChange(value + 1)}
      />
    </div>
  );
}
