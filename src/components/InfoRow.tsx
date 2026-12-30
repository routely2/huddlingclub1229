type InfoRowProps = {
  label: string;
  value: string;
  type?: "inline" | "spread";
};

// inline: 라벨과 값을 붙여서, spread: 양쪽 끝으로 벌려서 보여준다
export function InfoRow({ label, value, type = "inline" }: InfoRowProps) {
  if (type === "spread") {
    return (
      <div className="flex w-full items-center gap-control-compact">
        <span className="shrink-0 typo-body-md text-text-secondary">{label}</span>
        <span className="min-w-0 flex-1 text-right wrap-anywhere typo-label-md text-text-strong">
          {value}
        </span>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-control-compact">
      <span className="shrink-0 typo-label-lg text-text-secondary">{label}</span>
      <span aria-hidden="true" className="h-14 w-px shrink-0 bg-border-default" />
      <span className="min-w-0 wrap-anywhere typo-label-lg text-text-strong">{value}</span>
    </div>
  );
}
