type StatCardProps = {
  label: string;
  value: string;
  highlight?: boolean;
};

export function StatCard({ label, value, highlight = false }: StatCardProps) {
  const cardColor = highlight ? "bg-info-subtle" : "bg-surface-subtle";
  const valueColor = highlight ? "text-info-strong" : "text-text-strong";

  return (
    <div
      className={`flex w-full flex-col items-center gap-inline-sm rounded-card px-control-x py-stack-md ${cardColor}`}
    >
      <span className="typo-caption-md text-text-secondary">{label}</span>
      <span className={`typo-title-lg ${valueColor}`}>{value}</span>
    </div>
  );
}
