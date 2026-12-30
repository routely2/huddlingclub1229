import { useId, type ComponentProps } from "react";
import { TextareaField } from "@/components/TextareaField";
import { Label } from "@/components/Label";

type TextareaProps = Omit<ComponentProps<typeof TextareaField>, "rows"> & {
  label: string;
  helper?: string;
  rows?: 2 | 4;
};

export function Textarea({ label, helper, id, required, rows = 4, ...props }: TextareaProps) {
  // id를 받지 않으면 겹치지 않는 id를 만들어 라벨과 입력칸을 연결한다
  const autoId = useId();
  const fieldId = id ?? autoId;
  const helperId = `${fieldId}-helper`;

  return (
    <div className="flex w-full flex-col items-start gap-inline-compact">
      <Label htmlFor={fieldId} required={required}>
        {label}
      </Label>
      <TextareaField
        id={fieldId}
        required={required}
        rows={rows}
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
