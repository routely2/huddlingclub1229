import { IconCheck } from "@/components/IconCheck";

export function SuccessIcon() {
  return (
    <span className="flex size-64 shrink-0 items-center justify-center rounded-pill bg-info-subtle text-info-strong">
      <IconCheck size={32} />
    </span>
  );
}
