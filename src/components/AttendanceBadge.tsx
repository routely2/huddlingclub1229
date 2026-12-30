type AttendanceBadgeProps = {
  status: "yes" | "no";
};

const baseClass =
  "inline-flex shrink-0 whitespace-nowrap rounded-pill px-control-compact py-inline-sm typo-label-md";

const statusClass = {
  yes: "bg-info-subtle text-info-strong",
  no: "bg-background-subtle text-text-secondary",
};

export function AttendanceBadge({ status }: AttendanceBadgeProps) {
  return (
    <span className={`${baseClass} ${statusClass[status]}`}>
      {status === "yes" ? "참석" : "불참"}
    </span>
  );
}
