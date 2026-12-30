import { useId, type ComponentProps } from "react";
import { InputField } from "@/components/InputField";
import { Label } from "@/components/Label";

type InputProps = ComponentProps<typeof InputField> & {
  label: string;
  helper?: string;
};

export function Input({ label, helper, id, required, ...props }: InputProps) {
  // id를 받지 않으면 겹치지 않는 id를 만들어 라벨과 입력칸을 연결한다
  const autoId = useId();
  const fieldId = id ?? autoId;
  const helperId = `${fieldId}-helper`;

  return (
    <div className="flex w-full flex-col items-start gap-inline-compact">
      <Label htmlFor={fieldId} required={required}>
        {label}
      </Label>
      <InputField
        id={fieldId}
        required={required}
        aria-describedby={helper ? helperId : undefined}
        {...props}
      />
      {helper && (
        <p id={helperId} className="typo-caption-md text-text-tertiary">
          {helper}
        </p>
      )}
    </div>
  );
}
