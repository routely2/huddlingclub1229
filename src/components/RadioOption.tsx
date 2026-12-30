import { useId, type ComponentProps } from "react";
import { Label } from "@/components/Label";
import { Radio } from "@/components/Radio";

// Radio의 속성을 그대로 받는다
type RadioOptionProps = ComponentProps<typeof Radio> & {
  label: string;
};

export function RadioOption({ label, id, required, ...props }: RadioOptionProps) {
  const autoId = useId();
  const radioId = id ?? autoId;

  return (
    <div className="flex items-center">
      <Radio id={radioId} required={required} {...props} />
      <Label htmlFor={radioId} required={required}>
        {label}
      </Label>
    </div>
  );
}
