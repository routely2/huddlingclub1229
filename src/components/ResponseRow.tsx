import type { ComponentProps } from "react";
import { AttendanceBadge } from "@/components/AttendanceBadge";

type ResponseRowProps = {
  name: string;
  meta?: string;
  status: ComponentProps<typeof AttendanceBadge>["status"];
};

export function ResponseRow({ name, meta, status }: ResponseRowProps) {
  return (
    <div className="flex w-full items-center gap-stack-sm rounded-card border border-border-subtle bg-surface-default p-stack-md">
      <div className="flex min-w-0 flex-1 flex-col gap-inline-sm wrap-anywhere">
        <p className="typo-label-lg text-text-primary">{name}</p>
        {meta && <p className="typo-caption-md text-text-tertiary">{meta}</p>}
      </div>
      <AttendanceBadge status={status} />
    </div>
  );
}
